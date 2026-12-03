import { Request, Response, NextFunction } from "express";
import { config } from "../../config/index.js";
import { getSupabaseAnon } from "../../database/client.js";
import { AppError } from "../../middleware/errorHandler.js";
import {
  createAdminToken,
  isSupabaseUserSuperAdmin,
  timingSafePasskeyMatch,
} from "./adminAuth.js";
import { adminService } from "./adminService.js";

export class AdminController {
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password, passkey } = req.body || {};

      // Mode 1: Super Admin Passkey authentication
      if (typeof passkey === "string" && passkey.trim()) {
        if (!config.adminPasskey) {
          throw new AppError(
            "Super Admin passkey login is not configured on the server.",
            503,
            "ADMIN_PASSKEY_NOT_CONFIGURED"
          );
        }
        if (!timingSafePasskeyMatch(passkey.trim(), config.adminPasskey)) {
          throw new AppError("Invalid Super Admin passkey.", 401, "INVALID_ADMIN_CREDENTIALS");
        }

        const adminActor = {
          id: "super-admin-console",
          email: config.adminEmails[0] || "superadmin@nsctpulse.edu.pk",
        };
        const adminToken = createAdminToken(adminActor);

        res.cookie("nsct_admin_token", adminToken, {
          httpOnly: true,
          sameSite: "lax",
          secure: config.nodeEnv === "production",
          maxAge: 8 * 60 * 60 * 1000,
          path: "/",
        });

        res.json({
          success: true,
          admin: {
            ...adminActor,
            role: "super_admin",
            authMethod: "passkey",
          },
          adminToken,
        });
        return;
      }

      // Mode 2: Supabase Email + Password for a super_admin user
      if (typeof email === "string" && typeof password === "string" && email.trim() && password) {
        const cleanEmail = email.trim().toLowerCase();
        const supabase = getSupabaseAnon();
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

        if (error || !data?.user || !data?.session) {
          throw new AppError("Invalid email or password.", 401, "INVALID_ADMIN_CREDENTIALS");
        }

        if (!isSupabaseUserSuperAdmin(data.user)) {
          throw new AppError("Forbidden: This account does not hold Super Admin privileges.", 403, "FORBIDDEN");
        }

        const adminActor = {
          id: data.user.id,
          email: data.user.email || cleanEmail,
        };
        const adminToken = createAdminToken(adminActor);

        res.cookie("nsct_admin_token", adminToken, {
          httpOnly: true,
          sameSite: "lax",
          secure: config.nodeEnv === "production",
          maxAge: 8 * 60 * 60 * 1000,
          path: "/",
        });

        res.json({
          success: true,
          admin: {
            ...adminActor,
            role: "super_admin",
            authMethod: "supabase_jwt",
          },
          adminToken,
          supabaseAccessToken: data.session.access_token,
        });
        return;
      }

      throw new AppError("Please provide Super Admin credentials or passkey.", 400, "MISSING_CREDENTIALS");
    } catch (err) {
      next(err);
    }
  }

  async logout(_req: Request, res: Response): Promise<void> {
    res.clearCookie("nsct_admin_token", { path: "/" });
    res.json({ success: true, message: "Super Admin session terminated." });
  }

  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.superAdmin) {
        throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      }
      res.json({
        success: true,
        admin: {
          ...req.superAdmin,
          role: "super_admin",
        },
      });
    } catch (err) {
      next(err);
    }
  }

  async overview(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const overview = await adminService.getOverviewStats();
      res.json(overview);
    } catch (err) {
      next(err);
    }
  }

  async listUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const search = typeof req.query.search === "string" ? req.query.search : undefined;
      const role = typeof req.query.role === "string" ? req.query.role : undefined;
      const users = await adminService.listAudienceUsers(search, role);
      res.json({ users, total: users.length });
    } catch (err) {
      next(err);
    }
  }

  async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const created = await adminService.createUserAccount(req.body || {});
      res.status(201).json({
        success: true,
        user: created,
      });
    } catch (err) {
      next(err);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const targetId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const role = req.body?.role === "super_admin" ? "super_admin" : "student";
      const updated = await adminService.updateUserRole(targetId, role, req.superAdmin?.id);
      res.json({ success: true, ...updated });
    } catch (err) {
      next(err);
    }
  }

  async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const targetId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await adminService.deleteUserAccount(targetId, req.superAdmin?.id);
      res.json({
        success: true,
        message: "Account and all associated telemetry permanently deleted.",
      });
    } catch (err) {
      next(err);
    }
  }
}

export const adminController = new AdminController();
