import express from "express"
import { verifyToken } from "../middlewares/auth.middleware.js";
import { isAdmin } from "../middlewares/checkAdmin.middleware.js";
import { createWareHouse, getAllWareHouses, getStats, getWareHouse, updateWareHouse, updateWHstatus } from "../controllers/wareHouse.controller.js";
const router= express.Router();


router.get("/list",verifyToken, getAllWareHouses)
router.get("/stats", verifyToken, getStats)
router.post("/create", verifyToken, createWareHouse)
router.get("/:wareHouseId", verifyToken, getWareHouse)
router.patch("/:wareHouseId/status", verifyToken, updateWHstatus)
router.patch("/:wareHouseId/update", verifyToken, updateWareHouse)

export default router;