"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = requireRole;
const errors_1 = require("../utils/errors");
function requireRole(...allowedRoles) {
    return (req, _res, next) => {
        if (!req.user) {
            next(new errors_1.AppError("Not authenticated", 401, "UNAUTHORIZED"));
            return;
        }
        if (!allowedRoles.includes(req.user.role)) {
            next(new errors_1.AppError("You are not allowed to perform this action", 403, "FORBIDDEN"));
            return;
        }
        next();
    };
}
