import { Router } from "express";
import { healthController } from "./healthController.js";

export const healthRouter = Router();

healthRouter.get("/live", (req, res) => healthController.getLive(req, res));
healthRouter.get("/ready", (req, res) => healthController.getReady(req, res));
healthRouter.get("/", (req, res) => healthController.getLive(req, res));
