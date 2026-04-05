import { Schema, model, Types, type InferSchemaType } from "mongoose";

const financialRecordSchema = new Schema(
  {
    amount: { type: Number, required: true, min: 0 },
    type: { type: String, enum: ["INCOME", "EXPENSE"], required: true },
    category: { type: String, required: true, minlength: 2, maxlength: 100, trim: true },
    date: { type: Date, required: true },
    notes: { type: String, maxlength: 500 },
    createdById: { type: Schema.Types.ObjectId, required: true, ref: "User" },
    isDeleted: { type: Boolean, default: false }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret: Record<string, unknown>) => {
        ret.id = String(ret._id);
        delete ret._id;
      }
    }
  }
);

financialRecordSchema.virtual("createdBy", {
  ref: "User",
  localField: "createdById",
  foreignField: "_id",
  justOne: true
});

financialRecordSchema.index({ date: 1 });
financialRecordSchema.index({ category: 1 });
financialRecordSchema.index({ type: 1 });

export type FinancialRecordDocument = InferSchemaType<typeof financialRecordSchema> & {
  createdById: Types.ObjectId;
};

export const FinancialRecordModel = model("FinancialRecord", financialRecordSchema);
