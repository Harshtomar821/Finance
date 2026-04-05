import { Router } from "express";
import { login, me } from "./auth.controller";
import { validate } from "../../middleware/validate";
import { loginBodySchema } from "./auth.schemas";
import { authenticate } from "../../middleware/auth";

const router = Router();

router.post("/login", validate({ body: loginBodySchema }), login);
router.get("/me", authenticate, me);

export default router;
