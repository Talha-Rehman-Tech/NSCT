import { Router } from "express";
import { studyPlanController } from "./studyPlanController.js";
import { requireAuth } from "../../middleware/auth.js";

export const studyPlanV1Router = Router();

studyPlanV1Router.get("/current", requireAuth, (req, res, next) =>
  studyPlanController.getCurrentPlan(req, res, next)
);

studyPlanV1Router.post("/", requireAuth, (req, res, next) =>
  studyPlanController.createOrRefreshPlan(req, res, next)
);

studyPlanV1Router.patch("/items/:id", requireAuth, (req, res, next) =>
  studyPlanController.patchPlanItem(req, res, next)
);
