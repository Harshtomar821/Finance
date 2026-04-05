"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userIdParamSchema = exports.updateUserBodySchema = exports.createUserBodySchema = void 0;
const zod_1 = require("zod");
const roleEnum = zod_1.z.enum(["VIEWER", "ANALYST", "ADMIN"]);
exports.createUserBodySchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(80),
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6).max(100),
    role: roleEnum,
    isActive: zod_1.z.boolean().optional()
});
exports.updateUserBodySchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(80).optional(),
    password: zod_1.z.string().min(6).max(100).optional(),
    role: roleEnum.optional(),
    isActive: zod_1.z.boolean().optional()
});
exports.userIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().min(1)
});
