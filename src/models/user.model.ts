import { Schema, model, type InferSchemaType } from "mongoose";
import type { Role } from "../constants/roles";

const userSchema = new Schema(
  {
    name: { type: String, required: true, minlength: 2, maxlength: 80, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["VIEWER", "ANALYST", "ADMIN"], default: "VIEWER" },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret: Record<string, unknown>) => {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.password;
      }
    }
  }
);

export type UserDocument = InferSchemaType<typeof userSchema> & { role: Role };

export const UserModel = model("User", userSchema);
