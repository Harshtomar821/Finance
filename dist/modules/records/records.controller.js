"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRecord = createRecord;
exports.listRecords = listRecords;
exports.getRecordById = getRecordById;
exports.updateRecord = updateRecord;
exports.deleteRecord = deleteRecord;
const errors_1 = require("../../utils/errors");
const financialRecord_model_1 = require("../../models/financialRecord.model");
const RECORD_CREATOR_FIELDS = "name email role";
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
async function createRecord(req, res, next) {
    try {
        if (!req.user) {
            throw new errors_1.AppError("Not authenticated", 401, "UNAUTHORIZED");
        }
        const created = await financialRecord_model_1.FinancialRecordModel.create({
            ...req.body,
            createdById: req.user.id
        });
        res.status(201).json({ success: true, data: created.toJSON() });
    }
    catch (error) {
        next(error);
    }
}
async function listRecords(req, res, next) {
    try {
        const { type, category, startDate, endDate, page, limit } = req.query;
        const where = {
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
            financialRecord_model_1.FinancialRecordModel.find(where)
                .sort({ date: -1 })
                .skip(skip)
                .limit(limit)
                .populate("createdBy", RECORD_CREATOR_FIELDS)
                .exec(),
            financialRecord_model_1.FinancialRecordModel.countDocuments(where)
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
    }
    catch (error) {
        next(error);
    }
}
async function getRecordById(req, res, next) {
    try {
        const { id } = req.params;
        const record = await financialRecord_model_1.FinancialRecordModel.findOne({ _id: id, isDeleted: false })
            .populate("createdBy", RECORD_CREATOR_FIELDS)
            .exec();
        if (!record) {
            throw new errors_1.AppError("Record not found", 404, "RECORD_NOT_FOUND");
        }
        res.json({ success: true, data: record.toJSON() });
    }
    catch (error) {
        next(error);
    }
}
async function updateRecord(req, res, next) {
    try {
        const { id } = req.params;
        const existing = await financialRecord_model_1.FinancialRecordModel.findOne({ _id: id, isDeleted: false }).exec();
        if (!existing) {
            throw new errors_1.AppError("Record not found", 404, "RECORD_NOT_FOUND");
        }
        const updated = await financialRecord_model_1.FinancialRecordModel.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true
        }).exec();
        if (!updated) {
            throw new errors_1.AppError("Record not found", 404, "RECORD_NOT_FOUND");
        }
        res.json({ success: true, data: updated.toJSON() });
    }
    catch (error) {
        next(error);
    }
}
async function deleteRecord(req, res, next) {
    try {
        const { id } = req.params;
        const existing = await financialRecord_model_1.FinancialRecordModel.findOne({ _id: id, isDeleted: false }).exec();
        if (!existing) {
            throw new errors_1.AppError("Record not found", 404, "RECORD_NOT_FOUND");
        }
        await financialRecord_model_1.FinancialRecordModel.findByIdAndUpdate(id, { isDeleted: true }).exec();
        res.status(204).send();
    }
    catch (error) {
        next(error);
    }
}
