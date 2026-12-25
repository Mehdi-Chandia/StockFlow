import express from "express"
import { verifyToken } from "../middlewares/auth.middleware.js";
import { cancelOrder, createOrder, getOrder, getOrders, getOrderStats, getProductOrders, getWareHouseOrders, updateOrderStatus } from "../controllers/order.controller.js";
const router= express.Router();

router.use(verifyToken)

router.get("/list", getOrders)
router.get("/stats", getOrderStats)
router.post("/create-order", createOrder)
router.get("/:warehouseId/warehouse", getWareHouseOrders)
router.get("/:productId/product", getProductOrders)
router.get("/:orderId", getOrder)
router.patch("/:orderId/delivered", updateOrderStatus)
router.patch("/:orderId/cancel", cancelOrder)


export default router;