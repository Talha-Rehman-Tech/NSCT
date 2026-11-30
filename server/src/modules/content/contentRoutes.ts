import { Router } from "express";
import { contentController } from "./contentController.js";
import { optionalAuth } from "../../middleware/auth.js";

export const contentV1Router = Router();

contentV1Router.get("/blueprint", optionalAuth, (req, res, next) =>
  contentController.getBlueprint(req, res, next)
);

contentV1Router.get("/questions", optionalAuth, (req, res, next) =>
  contentController.getQuestions(req, res, next)
);

contentV1Router.get("/questions/:id", optionalAuth, (req, res, next) =>
  contentController.getQuestion(req, res, next)
);

contentV1Router.post("/questions/evaluate", optionalAuth, (req, res, next) =>
  contentController.evaluateAnswers(req, res, next)
);
