import express from "express";
import {
  createHelpRequest,
  getHelpRequests,
} from "../controllers/helpRequestController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, createHelpRequest);
router.get("/", protect, authorizeRoles("admin"), getHelpRequests);

export default router;