import express from "express"
import { verifyToken } from "../middlewares/auth.middleware.js";
import { getAllMovements, getMovement } from "../controllers/stockMovement.controller.js";
const router= express.Router();


router.get("/list", verifyToken, getAllMovements)
router.get("/:id", verifyToken, getMovement)

export default router;