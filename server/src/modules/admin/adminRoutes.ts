import { Router } from "express";
import { adminController } from "./adminController.js";
import { requireSuperAdmin } from "./adminAuth.js";
import { rateLimiter } from "../../middleware/rateLimiter.js";

const adminLoginRateLimit = rateLimiter({ windowMs: 15 * 60 * 1000, max: 20, prefix: "admin-login" });

export const adminV1Router = Router();

adminV1Router.post("/login", adminLoginRateLimit, (req, res, next) => adminController.login(req, res, next));
adminV1Router.post("/logout", (req, res) => adminController.logout(req, res));

adminV1Router.get("/me", requireSuperAdmin, (req, res, next) => adminController.me(req, res, next));
adminV1Router.get("/overview", requireSuperAdmin, (req, res, next) => adminController.overview(req, res, next));
adminV1Router.get("/users", requireSuperAdmin, (req, res, next) => adminController.listUsers(req, res, next));
adminV1Router.post("/users", requireSuperAdmin, (req, res, next) => adminController.createUser(req, res, next));
adminV1Router.patch("/users/:id/role", requireSuperAdmin, (req, res, next) => adminController.updateUserRole(req, res, next));
adminV1Router.delete("/users/:id", requireSuperAdmin, (req, res, next) => adminController.deleteUser(req, res, next));
