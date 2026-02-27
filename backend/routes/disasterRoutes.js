import express from "express";
import {
  createDisaster,
  getDisasters,
} from "../controllers/disasterController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getDisasters);
router.post("/", protect, authorizeRoles("admin"), createDisaster);

export default router;