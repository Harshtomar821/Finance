"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
const jwt_1 = require("../lib/jwt");
const errors_1 = require("../utils/errors");
function authenticate(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        next(new errors_1.AppError("Missing or invalid authorization header", 401, "UNAUTHORIZED"));
        return;
    }
    const token = authHeader.slice(7);
    try {
        const payload = (0, jwt_1.verifyAccessToken)(token);
        req.user = { id: payload.sub, role: payload.role };
        next();
    }
    catch {
        next(new errors_1.AppError("Invalid or expired token", 401, "UNAUTHORIZED"));
    }
}
