import { z } from "zod";

const recordTypeEnum = z.enum(["INCOME", "EXPENSE"]);

export const createRecordBodySchema = z.object({
  amount: z.number().positive(),
  type: recordTypeEnum,
  category: z.string().min(2).max(100),
  date: z.coerce.date(),
  notes: z.string().max(500).optional()
});

export const updateRecordBodySchema = z.object({
  amount: z.number().positive().optional(),
  type: recordTypeEnum.optional(),
  category: z.string().min(2).max(100).optional(),
  date: z.coerce.date().optional(),
  notes: z.string().max(500).optional()
});

export const recordIdParamSchema = z.object({
  id: z.string().min(1)
});

export const listRecordQuerySchema = z.object({
  type: recordTypeEnum.optional(),
  category: z.string().min(1).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20)
});
