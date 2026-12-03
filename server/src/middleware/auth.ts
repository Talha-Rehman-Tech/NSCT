import { Request, Response, NextFunction } from "express";
import { getSupabaseAnon } from "../database/client.js";
import { AppError } from "./errorHandler.js";

export interface AuthenticatedUser {
  id?: string;
  authUserId: string;
  email: string;
  isDemo: boolean;
  profileId?: string;
  role?: string;
  appMetadata?: Record<string, any>;
  userMetadata?: Record<string, any>;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export const DEMO_AUTH_USER: AuthenticatedUser = {
  authUserId: "00000000-0000-0000-0000-000000000000",
  email: "talha.demo@cui.edu.pk",
  isDemo: true,
  profileId: "00000000-0000-0000-0000-000000000001",
};

export async function requireAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  const demoBypassHeader = req.headers["x-demo-bypass"];
  const cookieHeader = req.headers.cookie || "";
  const isDemoCookie = cookieHeader.split(";").some((c) => c.trim() === "nsct_demo_mode=true");

  // 1. Check Bearer token
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7).trim();
    if (token) {
      try {
        const supabase = getSupabaseAnon();
        const { data, error } = await supabase.auth.getUser(token);
        if (!error && data?.user) {
          req.user = {
            authUserId: data.user.id,
            email: data.user.email || "",
            isDemo: false,
          };
          return next();
        }
      } catch (err) {
        // Invalid or expired JWT — never fall through to demo bypass when an invalid Bearer token was presented
      }
      return next(new AppError("Invalid or expired authentication token.", 401, "UNAUTHORIZED"));
    }
  }

  // 2. Explicit Evaluator / Judge Demo student session (never implicitly bypassed in dev)
  if (demoBypassHeader === "true" || isDemoCookie) {
    req.user = DEMO_AUTH_USER;
    return next();
  }

  return next(new AppError("Authentication required. Please provide a valid Bearer token.", 401, "UNAUTHORIZED"));
}

/**
 * Strict authentication middleware that rejects Demo bypasses.
 * Required for sensitive account mutations such as permanent account deletion.
 */
export async function requireStrictAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Strict authentication with a valid Bearer token is required for this action.", 401, "UNAUTHORIZED"));
  }

  const token = authHeader.substring(7).trim();
  if (!token) {
    return next(new AppError("Authentication token is missing.", 401, "UNAUTHORIZED"));
  }

  try {
    const supabase = getSupabaseAnon();
    const { data, error } = await supabase.auth.getUser(token);
    if (!error && data?.user) {
      req.user = {
        id: data.user.id,
        authUserId: data.user.id,
        email: data.user.email || "",
        isDemo: false,
        role: (data.user.app_metadata?.role as string) || data.user.role || "authenticated",
        appMetadata: data.user.app_metadata || {},
        userMetadata: data.user.user_metadata || {},
      };
      return next();
    }
  } catch {
    // Fall through to 401
  }

  return next(new AppError("Invalid or expired authentication token.", 401, "UNAUTHORIZED"));
}

export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  const demoBypassHeader = req.headers["x-demo-bypass"];
  const cookieHeader = req.headers.cookie || "";
  const isDemoCookie = cookieHeader.includes("nsct_demo_mode=true");

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7).trim();
    if (token) {
      try {
        const supabase = getSupabaseAnon();
        const { data, error } = await supabase.auth.getUser(token);
        if (!error && data?.user) {
          req.user = {
            authUserId: data.user.id,
            email: data.user.email || "",
            isDemo: false,
          };
          return next();
        }
      } catch {}
    }
  }

  if (demoBypassHeader === "true" || isDemoCookie) {
    req.user = DEMO_AUTH_USER;
  }

  return next();
}
