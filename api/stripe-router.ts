import { z } from "zod";
import { createRouter, publicQuery, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { payments, users } from "@db/schema";
import { eq, and, desc } from "drizzle-orm";
import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || "";
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";

// Plan pricing for upgrade calculations
const planPrices: Record<string, number> = {
  free: 0,
  bronze: 4.99,
  silver: 9.99,
  gold: 14.99,
  platinum: 19.99,
};

let stripeInstance: Stripe | null = null;

function getStripe(): Stripe | null {
  if (!stripeSecretKey) return null;
  if (!stripeInstance) {
    stripeInstance = new Stripe(stripeSecretKey, { apiVersion: "2026-05-27.dahlia" });
  }
  return stripeInstance;
}

export const stripeRouter = createRouter({
  // Check if Stripe is configured
  isConfigured: publicQuery.query(() => {
    return { configured: !!stripeSecretKey };
  }),

  // Calculate upgrade price (difference only)
  calculateUpgrade: authedQuery
    .input(z.object({ targetPlan: z.enum(["bronze", "silver", "gold", "platinum"]) }))
    .query(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user.id;

      // Get user's current plan
      const userRecord = await db.select().from(users).where(eq(users.id, userId));
      const currentPlan = userRecord[0]?.plan || "free";

      // Get total amount already paid by this user
      const paidResult = await db
        .select({ total: payments.amount })
        .from(payments)
        .where(and(eq(payments.userId, userId), eq(payments.status, "completed")))
        .orderBy(desc(payments.createdAt));

      // Calculate total paid (sum of all completed payments)
      const totalPaid = paidResult.reduce((sum, p) => sum + p.total, 0);

      const currentPrice = planPrices[currentPlan] || 0;
      const targetPrice = planPrices[input.targetPlan] || 0;

      // Upgrade only allowed if going UP
      if (targetPrice <= currentPrice) {
        return {
          canUpgrade: false,
          currentPlan,
          targetPlan: input.targetPlan,
          currentPrice,
          targetPrice,
          totalPaid,
          upgradePrice: 0,
          message: "Solo puedes subir de plan, no bajar.",
        };
      }

      // User pays the difference between target and what they already paid
      // (not just current plan price, because they might have done multiple upgrades)
      const upgradePrice = Math.max(0, targetPrice - totalPaid);

      return {
        canUpgrade: true,
        currentPlan,
        targetPlan: input.targetPlan,
        currentPrice,
        targetPrice,
        totalPaid,
        upgradePrice,
        message: upgradePrice === 0
          ? "Ya has pagado suficiente. Upgrade gratuito!"
          : `Pagas solo $${upgradePrice} de diferencia`,
      };
    }),

  // Create Stripe Checkout session (supports both new purchase and upgrade)
  createCheckout: authedQuery
    .input(
      z.object({
        plan: z.enum(["bronze", "silver", "gold", "platinum"]),
        price: z.number().min(0), // Can be 0 for free upgrades
        isUpgrade: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      if (!stripe) {
        throw new Error("Stripe is not configured. Please set STRIPE_SECRET_KEY.");
      }

      const planNames: Record<string, string> = {
        bronze: "Bronze",
        silver: "Silver",
        gold: "Gold",
        platinum: "Platinum",
      };

      const description = input.isUpgrade
        ? `Upgrade a Plan ${planNames[input.plan]} - WC2026 Pool`
        : `WC2026 Pool - Plan ${planNames[input.plan]}`;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: description,
                description: `${input.plan === "platinum" ? "100%" : input.plan === "gold" ? "75%" : input.plan === "silver" ? "50%" : "25%"} del pozo acumulado${input.isUpgrade ? " (Upgrade)" : ""}`,
              },
              unit_amount: input.price * 100, // cents
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${frontendUrl}/pricing?success=true&plan=${input.plan}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${frontendUrl}/pricing?canceled=true`,
        metadata: {
          userId: String(ctx.user.id),
          plan: input.plan,
          price: String(input.price),
          isUpgrade: String(input.isUpgrade),
        },
        customer_email: ctx.user.email || undefined,
      });

      return { url: session.url };
    }),

  // Verify payment after success return
  verifyPayment: authedQuery
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const stripe = getStripe();
      if (!stripe) return { success: false, error: "Stripe not configured" };

      const session = await stripe.checkout.sessions.retrieve(input.sessionId);
      if (session.payment_status === "paid") {
        const plan = session.metadata?.plan as "bronze" | "silver" | "gold" | "platinum";
        const amount = Number(session.metadata?.price || 0);
        const userId = ctx.user.id;
        const isUpgrade = session.metadata?.isUpgrade === "true";

        const db = getDb();

        // Check if payment already recorded
        const existing = await db
          .select()
          .from(payments)
          .where(eq(payments.transactionId, session.id));

        if (!existing.length) {
          await db.insert(payments).values({
            userId,
            plan,
            amount,
            status: "completed",
            method: "stripe",
            transactionId: session.id,
          });
          // Update user plan (this changes their category!)
          await db.update(users).set({ plan }).where(eq(users.id, userId));
        }

        return {
          success: true,
          plan,
          isUpgrade,
          message: isUpgrade
            ? `Upgrade exitoso! Ahora eres plan ${plan.charAt(0).toUpperCase() + plan.slice(1)}`
            : `Pago exitoso! Plan ${plan} activado`,
        };
      }
      return { success: false, error: "Payment not completed" };
    }),

  // Webhook for Stripe events
  webhook: publicQuery
    .input(
      z.object({
        payload: z.string(),
        signature: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const stripe = getStripe();
      if (!stripe) return { received: false, error: "Stripe not configured" };

      try {
        const event = stripe.webhooks.constructEvent(
          input.payload,
          input.signature,
          stripeWebhookSecret
        );

        if (event.type === "checkout.session.completed") {
          const session = event.data.object as Stripe.Checkout.Session;
          const userId = Number(session.metadata?.userId);
          const plan = session.metadata?.plan as "bronze" | "silver" | "gold" | "platinum";
          const amount = (session.amount_total ?? 0) / 100;

          if (userId && plan) {
            const db = getDb();
            await db.insert(payments).values({
              userId,
              plan,
              amount,
              status: "completed",
              method: "stripe",
              transactionId: session.id,
            });
            await db.update(users).set({ plan }).where(eq(users.id, userId));
          }
        }

        return { received: true };
      } catch {
        return { received: false, error: "Invalid signature" };
      }
    }),
});
