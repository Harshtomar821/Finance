"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../../middleware/auth");
const rbac_1 = require("../../middleware/rbac");
const dashboard_controller_1 = require("./dashboard.controller");
const router = (0, express_1.Router)();
router.get("/summary", auth_1.authenticate, (0, rbac_1.requireRole)("VIEWER", "ANALYST", "ADMIN"), dashboard_controller_1.getDashboardSummary);
exports.default = router;
