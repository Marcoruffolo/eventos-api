import { Router } from "express";
import { uploadSignature } from "../controllers/upload.controller.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";

const router = Router()
router.post("/signature", authenticate, authorize(["organizer","admin"]), uploadSignature)

export default router
