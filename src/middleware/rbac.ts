import { Request, Response, NextFunction } from "express";
import type { Role } from "../constants/roles";
import { AppError } from "../utils/errors";

export function requireRole(...allowedRoles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new AppError("Not authenticated", 401, "UNAUTHORIZED"));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(new AppError("You are not allowed to perform this action", 403, "FORBIDDEN"));
      return;
    }

    next();
  };
}
