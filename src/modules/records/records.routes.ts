import { Router } from "express";
import { authenticate } from "../../middleware/auth";
import { requireRole } from "../../middleware/rbac";
import { validate } from "../../middleware/validate";
import {
  createRecord,
  deleteRecord,
  getRecordById,
  listRecords,
  updateRecord
} from "./records.controller";
import {
  createRecordBodySchema,
  listRecordQuerySchema,
  recordIdParamSchema,
  updateRecordBodySchema
} from "./records.schemas";

const router = Router();

router.use(authenticate);

router.get("/", requireRole("ANALYST", "ADMIN"), validate({ query: listRecordQuerySchema }), listRecords);
router.get("/:id", requireRole("ANALYST", "ADMIN"), validate({ params: recordIdParamSchema }), getRecordById);
router.post("/", requireRole("ADMIN"), validate({ body: createRecordBodySchema }), createRecord);
router.patch(
  "/:id",
  requireRole("ADMIN"),
  validate({ params: recordIdParamSchema, body: updateRecordBodySchema }),
  updateRecord
);
router.delete("/:id", requireRole("ADMIN"), validate({ params: recordIdParamSchema }), deleteRecord);

export default router;
