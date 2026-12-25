import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { getInvoice, getInvoices, getInvoiceStats } from "../controllers/invoice.controller.js";
const router= express.Router();

router.use(verifyToken);

router.get("/list", getInvoices);
router.get("/stats", getInvoiceStats)
router.get("/:invoiceId", getInvoice)

export default router;