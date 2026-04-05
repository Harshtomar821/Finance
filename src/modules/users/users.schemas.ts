import { z } from "zod";

const roleEnum = z.enum(["VIEWER", "ANALYST", "ADMIN"]);

export const createUserBodySchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  role: roleEnum,
  isActive: z.boolean().optional()
});

export const updateUserBodySchema = z.object({
  name: z.string().min(2).max(80).optional(),
  password: z.string().min(6).max(100).optional(),
  role: roleEnum.optional(),
  isActive: z.boolean().optional()
});

export const userIdParamSchema = z.object({
  id: z.string().min(1)
});
