"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialRecordModel = void 0;
const mongoose_1 = require("mongoose");
const financialRecordSchema = new mongoose_1.Schema({
    amount: { type: Number, required: true, min: 0 },
    type: { type: String, enum: ["INCOME", "EXPENSE"], required: true },
    category: { type: String, required: true, minlength: 2, maxlength: 100, trim: true },
    date: { type: Date, required: true },
    notes: { type: String, maxlength: 500 },
    createdById: { type: mongoose_1.Schema.Types.ObjectId, required: true, ref: "User" },
    isDeleted: { type: Boolean, default: false }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (_doc, ret) => {
            ret.id = String(ret._id);
            delete ret._id;
        }
    }
});
financialRecordSchema.virtual("createdBy", {
    ref: "User",
    localField: "createdById",
    foreignField: "_id",
    justOne: true
});
financialRecordSchema.index({ date: 1 });
financialRecordSchema.index({ category: 1 });
financialRecordSchema.index({ type: 1 });
exports.FinancialRecordModel = (0, mongoose_1.model)("FinancialRecord", financialRecordSchema);
