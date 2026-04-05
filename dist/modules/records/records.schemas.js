"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listRecordQuerySchema = exports.recordIdParamSchema = exports.updateRecordBodySchema = exports.createRecordBodySchema = void 0;
const zod_1 = require("zod");
const recordTypeEnum = zod_1.z.enum(["INCOME", "EXPENSE"]);
exports.createRecordBodySchema = zod_1.z.object({
    amount: zod_1.z.number().positive(),
    type: recordTypeEnum,
    category: zod_1.z.string().min(2).max(100),
    date: zod_1.z.coerce.date(),
    notes: zod_1.z.string().max(500).optional()
});
exports.updateRecordBodySchema = zod_1.z.object({
    amount: zod_1.z.number().positive().optional(),
    type: recordTypeEnum.optional(),
    category: zod_1.z.string().min(2).max(100).optional(),
    date: zod_1.z.coerce.date().optional(),
    notes: zod_1.z.string().max(500).optional()
});
exports.recordIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().min(1)
});
exports.listRecordQuerySchema = zod_1.z.object({
    type: recordTypeEnum.optional(),
    category: zod_1.z.string().min(1).optional(),
    startDate: zod_1.z.coerce.date().optional(),
    endDate: zod_1.z.coerce.date().optional(),
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(20)
});
