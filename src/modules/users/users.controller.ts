import { Request, Response, NextFunction } from "express";
import { hashPassword } from "../../utils/password";
import { AppError } from "../../utils/errors";
import { UserModel } from "../../models/user.model";

export async function createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, email, password, role, isActive } = req.body;

    const existing = await UserModel.findOne({ email: String(email).toLowerCase() }).exec();
    if (existing) {
      throw new AppError("Email already exists", 409, "EMAIL_ALREADY_EXISTS");
    }

    const hashedPassword = await hashPassword(password);

    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      role,
      isActive: isActive ?? true
    });

    res.status(201).json({ success: true, data: user.toJSON() });
  } catch (error) {
    next(error);
  }
}

export async function listUsers(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const users = await UserModel.find()
      .sort({ createdAt: -1 })
      .select("name email role isActive createdAt updatedAt")
      .exec();

    res.json({ success: true, data: users.map((user) => user.toJSON()) });
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    const user = await UserModel.findById(id)
      .select("name email role isActive createdAt updatedAt")
      .exec();

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    res.json({ success: true, data: user.toJSON() });
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const { name, password, role, isActive } = req.body;

    const existing = await UserModel.findById(id).exec();
    if (!existing) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const data: Record<string, unknown> = {};
    if (name !== undefined) data.name = name;
    if (role !== undefined) data.role = role;
    if (isActive !== undefined) data.isActive = isActive;
    if (password !== undefined) data.password = await hashPassword(password);

    const updated = await UserModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    })
      .select("name email role isActive createdAt updatedAt")
      .exec();

    if (!updated) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    res.json({ success: true, data: updated.toJSON() });
  } catch (error) {
    next(error);
  }
}
