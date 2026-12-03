import crypto from "node:crypto";
import { Request, Response, NextFunction } from "express";
import { config } from "../../config/index.js";
import { getSupabaseAnon } from "../../database/client.js";
import { AppError } from "../../middleware/errorHandler.js";

export interface SuperAdminActor {
  id: string;
  email: string;
  authMethod: "passkey" | "supabase_jwt";
}

declare global {
  namespace Express {
    interface Request {
      superAdmin?: SuperAdminActor;
    }
  }
}

interface AdminTokenPayload {
  sub: string;
  email: string;
  role: "super_admin";
  exp: number;
}

export function createAdminToken(actor: { id: string; email: string }): string {
  const payload: AdminTokenPayload = {
    sub: actor.id,
    email: actor.email,
    role: "super_admin",
    exp: Date.now() + 8 * 60 * 60 * 1000, // 8 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", config.adminTokenSecret)
    .update(encoded)
    .digest("base64url");
  return `adm.${encoded}.${sig}`;
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  if (!token.startsWith("adm.")) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [, encoded, providedSig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", config.adminTokenSecret)
    .update(encoded)
    .digest("base64url");

  const bufA = Buffer.from(providedSig, "utf8");
  const bufB = Buffer.from(expectedSig, "utf8");
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminTokenPayload;
    if (payload.role !== "super_admin" || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function timingSafePasskeyMatch(input: string, expected: string): boolean {
  if (!input || !expected) return false;
  const hashA = crypto.createHash("sha256").update(input).digest();
  const hashB = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isSupabaseUserSuperAdmin(user: {
  email?: string | null;
  app_metadata?: Record<string, any>;
}): boolean {
  if (user.app_metadata?.role === "super_admin") return true;
  const email = (user.email || "").trim().toLowerCase();
  return Boolean(email && config.adminEmails.includes(email));
}

function extractAdminCookie(cookieHeader?: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === "nsct_admin_token") {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

export async function requireSuperAdmin(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7).trim() : null;
  const cookieToken = extractAdminCookie(req.headers.cookie);

  // 1. Check signed Super Admin token (from Bearer or HttpOnly cookie)
  for (const candidate of [bearerToken, cookieToken]) {
    if (candidate) {
      const verified = verifyAdminToken(candidate);
      if (verified) {
        req.superAdmin = {
          id: verified.sub,
          email: verified.email,
          authMethod: "passkey",
        };
        return next();
      }
    }
  }

  // 2. Check Supabase Auth JWT + super_admin privilege
  if (bearerToken && !bearerToken.startsWith("adm.")) {
    try {
      const supabase = getSupabaseAnon();
      const { data, error } = await supabase.auth.getUser(bearerToken);
      if (!error && data?.user) {
        if (isSupabaseUserSuperAdmin(data.user)) {
          req.superAdmin = {
            id: data.user.id,
            email: data.user.email || "",
            authMethod: "supabase_jwt",
          };
          return next();
        }
        return next(new AppError("Forbidden: Super Admin privileges required.", 403, "FORBIDDEN"));
      }
    } catch {
      // Invalid JWT
    }
    return next(new AppError("Invalid or expired authentication token.", 401, "UNAUTHORIZED"));
  }

  return next(new AppError("Super Admin authentication required.", 401, "UNAUTHORIZED"));
}
