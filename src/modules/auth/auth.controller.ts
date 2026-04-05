import { Request, Response, NextFunction } from "express";
import { comparePassword } from "../../utils/password";
import { AppError } from "../../utils/errors";
import { signAccessToken } from "../../lib/jwt";
import { UserModel } from "../../models/user.model";

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email: String(email).toLowerCase() })
      .select("+password")
      .exec();
    if (!user) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }

    if (!user.isActive) {
      throw new AppError("User is inactive", 403, "USER_INACTIVE");
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }

    const token = signAccessToken({ sub: user.id, role: user.role });

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          isActive: user.isActive
        }
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function me(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError("Not authenticated", 401, "UNAUTHORIZED");
    }

    const user = await UserModel.findById(userId)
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
