import express from "express"
import { verifyToken } from "../middlewares/auth.middleware.js";
import { approvePurchaseOrder, cancelPurchaseOrder, createPurchaseOrder, getPurchaseOrder, getPurchaseOrders, getPurchaseOrderStats, submitPurchaseOrder, updatePurchaseOrder } from "../controllers/purchaseOrder.controller.js";
const router= express.Router()

router.use(verifyToken)

router.get("/list", getPurchaseOrders)
router.get("/stats", getPurchaseOrderStats)
router.patch("/:poId/approve", approvePurchaseOrder)
router.patch("/:poId/cancel", cancelPurchaseOrder)
router.patch("/:poId/submit", submitPurchaseOrder)
router.patch("/:poId/update", updatePurchaseOrder)
router.get("/:poId", getPurchaseOrder)
router.post("/create", createPurchaseOrder)

export default router;