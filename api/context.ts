import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import type { User } from "@db/schema";
import { authenticateRequest } from "./kimi/auth";

export type TrpcContext = {
  req: Request;
  resHeaders: Headers;
  user?: User;
  clientIp?: string;
};

function getClientIp(req: Request): string | undefined {
  // Check common proxy headers
  const xfwd = req.headers.get("x-forwarded-for");
  if (xfwd) {
    // x-forwarded-for can contain multiple IPs: "client, proxy1, proxy2"
    return xfwd.split(",")[0]?.trim();
  }
  const xreal = req.headers.get("x-real-ip");
  if (xreal) return xreal;
  const cf = req.headers.get("cf-connecting-ip"); // Cloudflare
  if (cf) return cf;
  // Fallback to socket address (less reliable behind proxies)
  return undefined;
}

export async function createContext(
  opts: FetchCreateContextFnOptions,
): Promise<TrpcContext> {
  const ctx: TrpcContext = {
    req: opts.req,
    resHeaders: opts.resHeaders,
    clientIp: getClientIp(opts.req),
  };
  try {
    ctx.user = await authenticateRequest(opts.req.headers);
  } catch {
    // Authentication is optional here
  }
  return ctx;
}
