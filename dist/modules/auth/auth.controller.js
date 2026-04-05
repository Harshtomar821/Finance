"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.me = me;
const password_1 = require("../../utils/password");
const errors_1 = require("../../utils/errors");
const jwt_1 = require("../../lib/jwt");
const user_model_1 = require("../../models/user.model");
async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        const user = await user_model_1.UserModel.findOne({ email: String(email).toLowerCase() })
            .select("+password")
            .exec();
        if (!user) {
            throw new errors_1.AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
        }
        if (!user.isActive) {
            throw new errors_1.AppError("User is inactive", 403, "USER_INACTIVE");
        }
        const isMatch = await (0, password_1.comparePassword)(password, user.password);
        if (!isMatch) {
            throw new errors_1.AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
        }
        const token = (0, jwt_1.signAccessToken)({ sub: user.id, role: user.role });
        res.json({
            success: true,
            data: {
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    isActive: user.isActive
                }
            }
        });
    }
    catch (error) {
        next(error);
    }
}
async function me(req, res, next) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new errors_1.AppError("Not authenticated", 401, "UNAUTHORIZED");
        }
        const user = await user_model_1.UserModel.findById(userId)
            .select("name email role isActive createdAt updatedAt")
            .exec();
        if (!user) {
            throw new errors_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        res.json({ success: true, data: user.toJSON() });
    }
    catch (error) {
        next(error);
    }
}
