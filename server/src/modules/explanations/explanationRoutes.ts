import { Router } from "express";
import { explanationController } from "./explanationController.js";
import { requireAuth } from "../../middleware/auth.js";

export const explanationsV1Router = Router();

explanationsV1Router.post("/", requireAuth, (req, res, next) =>
  explanationController.explainMistake(req, res, next)
);
