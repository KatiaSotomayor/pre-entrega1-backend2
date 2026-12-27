import { Router } from "express";
import * as sessionsController from "../controllers/sessions.controller.js";

const router = Router();

router.post("/register", sessionsController.register);

export default router;
