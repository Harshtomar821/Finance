import { Router } from "express";
import { authenticate } from "../../middleware/auth";
import { requireRole } from "../../middleware/rbac";
import { getDashboardSummary } from "./dashboard.controller";

const router = Router();

router.get("/summary", authenticate, requireRole("VIEWER", "ANALYST", "ADMIN"), getDashboardSummary);

export default router;
