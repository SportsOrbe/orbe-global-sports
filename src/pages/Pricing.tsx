import { useState, useEffect } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Check, CreditCard, Shield, Zap, Star, Lock, Trophy,
  PiggyBank, Percent, Award,
  Landmark, Globe, ArrowUpCircle, Info,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSearchParams } from "react-router";

const planIcons: Record<string, typeof Trophy> = {
  Free: Star,
  Bronze: Shield,
  Silver: Zap,
  Gold: Trophy,
  Platinum: Lock,
};

const planPrices: Record<string, number> = {
  free: 0, bronze: 4.99, silver: 9.99, gold: 14.99, platinum: 19.99,
};
const planOrder = ["free", "bronze", "silver", "gold", "platinum"];

export default function Pricing() {
  const { t } = useTranslation();
  const { isAuthenticated, user } = useAuth();
  const { data: plans } = trpc.payments.pricing.useQuery();
  const { data: stats } = trpc.payments.stats.useQuery(undefined, { retry: false });
  const utils = trpc.useUtils();

  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const sessionId = searchParams.get("session_id");

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showTransferDialog, setShowTransferDialog] = useState(false);
  const [transferPlan, setTransferPlan] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const currentPlan = user?.plan || "free";
  const currentPlanIndex = planOrder.indexOf(currentPlan);

  // Separate prize pools per category
  const prizePools = stats?.prizePools ?? {};
  const totalPrizePool = Object.values(prizePools).reduce((a, b) => a + b, 0);

  useEffect(() => {
    if (success && sessionId && isAuthenticated) {
      utils.client.stripe.verifyPayment.query({ sessionId });
      setPaymentSuccess(true);
      utils.payments.pricing.invalidate();
      setTimeout(() => setPaymentSuccess(false), 5000);
    }
  }, [success, sessionId, isAuthenticated]);

  const handleStripePayment = async (plan: string, price: number, isUpgrade: boolean) => {
    if (!isAuthenticated) { window.location.href = "/login"; return; }
    try {
      const result = await utils.client.stripe.createCheckout.mutate({
        plan: plan as "bronze" | "silver" | "gold" | "platinum", price, isUpgrade,
      });
      if (result?.url) window.location.href = result.url;
    } catch { alert("Stripe no esta configurado."); }
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#0A1F14] to-[#0A4D2E] py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.pricing.title}</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">{t.pricing.subtitle}</p>

          {/* Total Prize Pool */}
          <div className="mt-8 inline-flex items-center gap-3 bg-white/10 backdrop-blur rounded-2xl px-8 py-4 border border-[#FFD700]/30">
            <PiggyBank className="w-8 h-8 text-[#FFD700]" />
            <div className="text-left">
              <div className="text-white/60 text-sm">Pozo Total (4 categorias)</div>
              <div className="text-[#FFD700] text-3xl font-bold">${totalPrizePool.toLocaleString()} USD</div>
              <div className="text-white/40 text-xs">Cada categoria tiene su propio pozo independiente</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Separate Pools Banner */}
      <section className="py-8 bg-[#0A4D2E]/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#FFF8E1] to-white border border-[#FFD700]/30 rounded-xl p-4 mb-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
            <div className="text-sm text-[#5A7062]">
              <strong className="text-[#1A2B1E]">4 pozos independientes:</strong> Cada categoria (Bronze, Silver, Gold, Platinum) tiene su propio acumulado.
              Lo que pagan los Bronze va al pozo Bronze, lo que pagan los Platinum va al pozo Platinum.
              El ganador de cada categoria se lleva el 100% (el 90% de las entradas) de SU propio pozo.
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { plan: "bronze", name: "Bronze", color: "#E65100", bg: "bg-[#FFF3E0]" },
              { plan: "silver", name: "Silver", color: "#616161", bg: "bg-[#F5F5F5]" },
              { plan: "gold", name: "Gold", color: "#F57F17", bg: "bg-[#FFF8E1]" },
              { plan: "platinum", name: "Platinum", color: "#1565C0", bg: "bg-[#E3F2FD]" },
            ].map((p) => (
              <div key={p.plan} className={`${p.bg} rounded-xl p-3 text-center border`} style={{ borderColor: p.color + "30" }}>
                <div className="font-bold text-[#1A2B1E]">{p.name}</div>
                <div className="text-lg font-bold" style={{ color: p.color }}>
                  ${(prizePools[p.plan] ?? 0).toLocaleString()}
                </div>
                <div className="text-[10px] text-[#22C55E] font-semibold">Ganador = 100% del pozo</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {paymentSuccess && (
        <div className="bg-[#22C55E] py-4 px-4">
          <div className="max-w-7xl mx-auto text-center text-white font-bold">
            Pago exitoso! Tu plan ha sido activado.
          </div>
        </div>
      )}
      {searchParams.get("canceled") && (
        <div className="bg-[#F59E0B] py-4 px-4">
          <div className="max-w-7xl mx-auto text-center text-white font-bold">
            Pago cancelado. Puedes intentarlo de nuevo cuando quieras.
          </div>
        </div>
      )}

      {isAuthenticated && currentPlan !== "free" && (
        <section className="py-6 bg-[#FFF8E1] border-b border-[#FFD700]/20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 text-[#1A2B1E]">
              <ArrowUpCircle className="w-5 h-5 text-[#F57F17]" />
              <span className="font-semibold">Tu plan actual: <strong className="capitalize">{currentPlan}</strong></span>
              <span className="text-[#5A7062]">· Puedes subir de plan pagando solo la diferencia</span>
            </div>
          </div>
        </section>
      )}

      {/* Plans */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {plans?.map((plan) => {
              const PlanIcon = planIcons[plan.name] || Star;
              const isCurrent = currentPlan === plan.plan;
              const thisPlanIndex = planOrder.indexOf(plan.plan);
              const isUpgrade = isAuthenticated && !isCurrent && thisPlanIndex > currentPlanIndex && currentPlan !== "free";
              const isDowngrade = thisPlanIndex < currentPlanIndex;
              const planPool = prizePools[plan.plan] ?? 0;
              const estimatedPrize = planPool; // Winner takes 100% of their category pool
              const upgradePrice = isAuthenticated && isUpgrade
                ? Math.max(0, (planPrices[plan.plan] || 0) - (planPrices[currentPlan] || 0))
                : plan.price;

              return (
                <Card
                  key={plan.plan}
                  className={`relative border-0 transition-all hover:-translate-y-1 hover:shadow-xl ${
                    plan.popular ? "ring-2 ring-[#FFD700] shadow-xl shadow-[#FFD700]/10 scale-105 z-10" : "shadow-lg"
                  } ${isCurrent ? "ring-2 ring-[#22C55E]" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFD700] text-[#0A1F14] text-xs font-bold px-3 py-1 rounded-full">
                      Mas Popular
                    </div>
                  )}
                  {isCurrent && (
                    <div className="absolute -top-3 right-2 bg-[#22C55E] text-white text-xs font-bold px-2 py-1 rounded-full">ACTIVO</div>
                  )}
                  {isUpgrade && (
                    <div className="absolute -top-3 right-2 bg-[#F57F17] text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <ArrowUpCircle className="w-3 h-3" /> UPGRADE
                    </div>
                  )}
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: plan.color + "20" }}>
                        <PlanIcon className="w-5 h-5" style={{ color: plan.color }} />
                      </div>
                      <div className="font-bold text-[#1A2B1E]">{plan.name}</div>
                    </div>

                    <div className="mb-1">
                      {isUpgrade ? (
                        <>
                          <span className="text-lg text-[#8BA396] line-through">${plan.price.toFixed(2)}</span>
                          <span className="text-3xl font-bold text-[#FF6B35] ml-2">${upgradePrice.toFixed(2)}</span>
                          <span className="text-[#8BA396] text-sm ml-1">diferencia</span>
                        </>
                      ) : (
                        <span className="text-3xl font-bold text-[#1A2B1E]">${plan.price.toFixed(2)}</span>
                      )}
                    </div>

                    {plan.prizePercentage > 0 && (
                      <>
                        <div className="text-sm font-semibold mb-2" style={{ color: plan.color }}>
                          Ganador: 100% del pozo {plan.name}
                        </div>
                        <div className="bg-[#F8FAF9] rounded-lg px-3 py-2 mb-3">
                          <div className="text-[10px] text-[#8BA396] uppercase">Pozo {plan.name}</div>
                          <div className="text-sm font-bold text-[#0A4D2E]">${planPool.toLocaleString()}</div>
                          <div className="text-[10px] text-[#8BA396]">Premio ganador: ${estimatedPrize.toLocaleString()}</div>
                        </div>
                      </>
                    )}

                    <div className="space-y-2 mb-5">
                      {plan.features.map((feature: string, i: number) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-[#5A7062]">
                          <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {isCurrent ? (
                      <Button className="w-full font-semibold bg-[#22C55E] text-white" disabled>Plan Actual</Button>
                    ) : isDowngrade ? (
                      <Button className="w-full font-semibold bg-[#8BA396] text-white" disabled>No disponible</Button>
                    ) : plan.price === 0 ? (
                      <Button className="w-full font-semibold" style={{ backgroundColor: plan.color, color: "white" }}
                        onClick={() => !isAuthenticated ? window.location.href = "/login" : setSelectedPlan(plan.plan)}>
                        Seleccionar Free
                      </Button>
                    ) : isUpgrade ? (
                      <div className="space-y-2">
                        <Button className="w-full font-semibold bg-[#FF6B35] hover:bg-[#E55A2B] text-white"
                          onClick={() => handleStripePayment(plan.plan, upgradePrice, true)}>
                          <ArrowUpCircle className="w-4 h-4 mr-1" />
                          Subir a {plan.name} (+${upgradePrice.toFixed(2)})
                        </Button>
                        <div className="text-[10px] text-center text-[#8BA396]">Pagas ${upgradePrice.toFixed(2)} de diferencia</div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Button className="w-full font-semibold bg-[#0A4D2E] hover:bg-[#063D22] text-white"
                          onClick={() => handleStripePayment(plan.plan, plan.price, false)}>
                          <CreditCard className="w-4 h-4 mr-2" /> Pagar con Tarjeta
                        </Button>
                        <Button variant="outline" className="w-full text-[#5A7062] border-[#D1DDD6] hover:bg-[#F8FAF9] text-xs"
                          onClick={() => { setTransferPlan(plan.plan); setShowTransferDialog(true); }}>
                          <Landmark className="w-3 h-3 mr-1" /> Transferencia Bancaria
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-xl font-bold text-[#1A2B1E] mb-6 text-center">Metodos de Pago Aceptados</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: CreditCard, title: "Tarjeta de Credito/Debito", desc: "Visa, Mastercard, Amex via Stripe. Procesado al instante.", color: "#0A4D2E" },
              { icon: Landmark, title: "Transferencia Bancaria", desc: "Transferencia a nuestra cuenta. Activacion manual en 24h.", color: "#FF6B35" },
              { icon: Globe, title: "PayPal (Proximamente)", desc: "Pago seguro con tu cuenta PayPal.", color: "#3B82F6" },
            ].map((m) => (
              <Card key={m.title} className="border border-[#E5EBE7]">
                <CardContent className="p-4 text-center">
                  <m.icon className="w-8 h-8 mx-auto mb-2" style={{ color: m.color }} />
                  <div className="font-semibold text-[#1A2B1E]">{m.title}</div>
                  <p className="text-xs text-[#5A7062] mt-1">{m.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-[#1A2B1E] text-center mb-2">Preguntas Frecuentes</h3>
          <p className="text-[#5A7062] text-center mb-8">Todo sobre premios, upgrades y costos</p>
          <div className="space-y-4">
            {[
              { icon: PiggyBank, q: "Como funcionan los pozos?", a: "Cada categoria tiene SU PROPIO pozo independiente. Lo que pagan los Bronze va al pozo Bronze, lo de los Silver al pozo Silver, etc. El ganador de cada categoria recibe el % de su pozo. No hay mezcla entre categorias." },
              { icon: Percent, q: "Cuanto gana el ganador de cada categoria?", a: "El ganador de cada categoria se lleva el 100% del pozo de su categoria. El pozo de cada categoria esta formado por el 90% de todas las entradas pagadas en esa categoria. Bronze: 100% del pozo Bronze. Silver: 100% del pozo Silver. Gold: 100% del pozo Gold. Platinum: 100% del pozo Platinum." },
              { icon: ArrowUpCircle, q: "Puedo subir de plan despues?", a: "Si! Pagas solo la diferencia. Ej: si tienes Bronze ($4.99) y quieres Gold ($14.99), pagas $10.00 de diferencia. Tus puntos se mantienen. No puedes bajar de plan." },
              { icon: Award, q: "Un usuario puede estar en varias categorias?", a: "No. Cada usuario compite en UNA sola categoria. Esto es lo justo: si pudieras estar en varias, tendrias mas oportunidades que los demas." },
              { icon: CreditCard, q: "Quien paga la comision de Stripe (2.9% + $0.30)?", a: "La comision de procesamiento la absorbemos nosotros del 10% que recibe la plataforma. Tu pagas exactamente el precio del plan ($4.99, $9.99, $14.99 o $19.99) y nada mas." },
              { icon: Landmark, q: "Como funciona la transferencia bancaria?", a: "Selecciona tu plan, realiza la transferencia por el monto exacto a nuestra cuenta Wise/Revolut, envias el comprobante y activamos tu plan en 24 horas." },
            ].map((faq, i) => {
              const Icon = faq.icon;
              return (
                <Card key={i} className="border border-[#E5EBE7]">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#0A4D2E]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#0A4D2E]" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#1A2B1E] mb-1">{faq.q}</div>
                        <div className="text-sm text-[#5A7062] leading-relaxed">{faq.a}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transfer Dialog */}
      <Dialog open={showTransferDialog} onOpenChange={() => setShowTransferDialog(false)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Pago por Transferencia Bancaria</DialogTitle></DialogHeader>
          <div className="py-4 space-y-4">
            <div className="bg-[#FFF8E1] border border-[#FFD700]/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Landmark className="w-5 h-5 text-[#FFD700]" />
                <span className="font-bold text-[#1A2B1E]">Datos de la cuenta (Wise/Revolut)</span>
              </div>
              <div className="text-sm text-[#5A7062] space-y-1">
                <p><strong>Banco:</strong> Wise / Revolut</p>
                <p><strong>Titular:</strong> WC2026 Pool</p>
                <p><strong>Referencia:</strong> Tu email + Plan {transferPlan?.toUpperCase()}</p>
              </div>
            </div>
            <div className="text-sm text-[#5A7062]">
              <p className="mb-2">1. Transfiere el monto exacto de tu plan.</p>
              <p className="mb-2">2. Guarda el comprobante.</p>
              <p className="mb-2">3. Envianos el comprobante.</p>
              <p>4. Activamos tu plan en <strong>24 horas</strong>.</p>
            </div>
            <Button className="w-full bg-[#0A4D2E] hover:bg-[#063D22] text-white" onClick={() => setShowTransferDialog(false)}>Entendido</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Free Dialog */}
      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Confirmar Plan Free</DialogTitle></DialogHeader>
          <div className="text-center py-6">
            <Star className="w-12 h-12 text-[#22C55E] mx-auto mb-4" />
            <p className="text-[#5A7062] mb-4">Plan <strong className="text-[#1A2B1E]">Free</strong> seleccionado.</p>
            <div className="bg-[#F8FAF9] rounded-lg p-3 mb-4 text-sm text-[#5A7062]">
              <p>Juegas por diversion sin premios en efectivo.</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setSelectedPlan(null)}>Cancelar</Button>
              <Button className="bg-[#22C55E] hover:bg-[#1a9e4b] text-white" onClick={() => { setSelectedPlan(null); alert("Plan Free activado!"); }}>Confirmar</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
