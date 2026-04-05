import { Router } from "express";
import { createUser, getUserById, listUsers, updateUser } from "./users.controller";
import { authenticate } from "../../middleware/auth";
import { requireRole } from "../../middleware/rbac";
import { validate } from "../../middleware/validate";
import { createUserBodySchema, updateUserBodySchema, userIdParamSchema } from "./users.schemas";

const router = Router();

router.use(authenticate, requireRole("ADMIN"));

router.post("/", validate({ body: createUserBodySchema }), createUser);
router.get("/", listUsers);
router.get("/:id", validate({ params: userIdParamSchema }), getUserById);
router.patch("/:id", validate({ params: userIdParamSchema, body: updateUserBodySchema }), updateUser);

export default router;
