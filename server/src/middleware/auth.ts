import { Request, Response, NextFunction } from "express";
import { getSupabaseAnon } from "../database/client.js";
import { AppError } from "./errorHandler.js";

export interface AuthenticatedUser {
  authUserId: string;
  email: string;
  isDemo: boolean;
  profileId?: string;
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
  const isDemoCookie = cookieHeader.includes("nsct_demo_mode=true");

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
        // Fall through to demo check or fail
      }
    }
  }

  // 2. Evaluator / Judge Demo student bypass
  if (demoBypassHeader === "true" || isDemoCookie || process.env.NODE_ENV === "development") {
    req.user = DEMO_AUTH_USER;
    return next();
  }

  return next(new AppError("Authentication required. Please provide a valid Bearer token.", 401, "UNAUTHORIZED"));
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
