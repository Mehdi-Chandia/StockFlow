import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { getAudit, getAudits } from "../controllers/auditLog.controller.js";
const router= express.Router();

router.use(verifyToken);

router.get("/list", getAudits);
router.get("/:auditId", getAudit);

export default router;