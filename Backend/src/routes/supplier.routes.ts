import express from "express"
import { verifyToken } from "../middlewares/auth.middleware.js";
import { createSupplier, getStats, getSupplier, getSuppliers,  updateStatus,  updateSupplier } from "../controllers/supplier.controller.js";
import { isAdmin } from "../middlewares/checkAdmin.middleware.js";
const  router= express.Router();

router.use(verifyToken);

router.post("/create", isAdmin, createSupplier);
router.get("/list", getSuppliers)
router.get("/stats", getStats)
router.get("/:supplierId", getSupplier);
router.patch("/:supplierId/status/update", updateStatus)
router.patch("/:supplierId/update", updateSupplier)

export default router;
