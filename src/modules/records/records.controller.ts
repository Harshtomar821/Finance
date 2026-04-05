import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { AppError } from "../../utils/errors";
import { listRecordQuerySchema } from "./records.schemas";
import { FinancialRecordModel } from "../../models/financialRecord.model";

type ListRecordQuery = z.infer<typeof listRecordQuerySchema>;

const RECORD_CREATOR_FIELDS = "name email role";

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function createRecord(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError("Not authenticated", 401, "UNAUTHORIZED");
    }

    const created = await FinancialRecordModel.create({
      ...req.body,
      createdById: req.user.id
    });

    res.status(201).json({ success: true, data: created.toJSON() });
  } catch (error) {
    next(error);
  }
}

export async function listRecords(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { type, category, startDate, endDate, page, limit } = req.query as unknown as ListRecordQuery;

    const where: Record<string, unknown> = {
      isDeleted: false,
    };

    if (type) {
      where.type = type;
    }
    if (category) {
      where.category = { $regex: escapeRegex(category), $options: "i" };
    }
    if (startDate || endDate) {
      where.date = {
        ...(startDate ? { $gte: startDate } : {}),
        ...(endDate ? { $lte: endDate } : {})
      };
    }

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      FinancialRecordModel.find(where)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit)
        .populate("createdBy", RECORD_CREATOR_FIELDS)
        .exec(),
      FinancialRecordModel.countDocuments(where)
    ]);

    res.json({
      success: true,
      data: {
        items: items.map((item) => item.toJSON()),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getRecordById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    const record = await FinancialRecordModel.findOne({ _id: id, isDeleted: false })
      .populate("createdBy", RECORD_CREATOR_FIELDS)
      .exec();

    if (!record) {
      throw new AppError("Record not found", 404, "RECORD_NOT_FOUND");
    }

    res.json({ success: true, data: record.toJSON() });
  } catch (error) {
    next(error);
  }
}

export async function updateRecord(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const existing = await FinancialRecordModel.findOne({ _id: id, isDeleted: false }).exec();

    if (!existing) {
      throw new AppError("Record not found", 404, "RECORD_NOT_FOUND");
    }

    const updated = await FinancialRecordModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    }).exec();

    if (!updated) {
      throw new AppError("Record not found", 404, "RECORD_NOT_FOUND");
    }

    res.json({ success: true, data: updated.toJSON() });
  } catch (error) {
    next(error);
  }
}

export async function deleteRecord(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const existing = await FinancialRecordModel.findOne({ _id: id, isDeleted: false }).exec();

    if (!existing) {
      throw new AppError("Record not found", 404, "RECORD_NOT_FOUND");
    }

    await FinancialRecordModel.findByIdAndUpdate(id, { isDeleted: true }).exec();

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
