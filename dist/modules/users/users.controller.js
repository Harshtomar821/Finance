"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
exports.listUsers = listUsers;
exports.getUserById = getUserById;
exports.updateUser = updateUser;
const password_1 = require("../../utils/password");
const errors_1 = require("../../utils/errors");
const user_model_1 = require("../../models/user.model");
async function createUser(req, res, next) {
    try {
        const { name, email, password, role, isActive } = req.body;
        const existing = await user_model_1.UserModel.findOne({ email: String(email).toLowerCase() }).exec();
        if (existing) {
            throw new errors_1.AppError("Email already exists", 409, "EMAIL_ALREADY_EXISTS");
        }
        const hashedPassword = await (0, password_1.hashPassword)(password);
        const user = await user_model_1.UserModel.create({
            name,
            email,
            password: hashedPassword,
            role,
            isActive: isActive ?? true
        });
        res.status(201).json({ success: true, data: user.toJSON() });
    }
    catch (error) {
        next(error);
    }
}
async function listUsers(_req, res, next) {
    try {
        const users = await user_model_1.UserModel.find()
            .sort({ createdAt: -1 })
            .select("name email role isActive createdAt updatedAt")
            .exec();
        res.json({ success: true, data: users.map((user) => user.toJSON()) });
    }
    catch (error) {
        next(error);
    }
}
async function getUserById(req, res, next) {
    try {
        const { id } = req.params;
        const user = await user_model_1.UserModel.findById(id)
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
async function updateUser(req, res, next) {
    try {
        const { id } = req.params;
        const { name, password, role, isActive } = req.body;
        const existing = await user_model_1.UserModel.findById(id).exec();
        if (!existing) {
            throw new errors_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        const data = {};
        if (name !== undefined)
            data.name = name;
        if (role !== undefined)
            data.role = role;
        if (isActive !== undefined)
            data.isActive = isActive;
        if (password !== undefined)
            data.password = await (0, password_1.hashPassword)(password);
        const updated = await user_model_1.UserModel.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        })
            .select("name email role isActive createdAt updatedAt")
            .exec();
        if (!updated) {
            throw new errors_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        res.json({ success: true, data: updated.toJSON() });
    }
    catch (error) {
        next(error);
    }
}
