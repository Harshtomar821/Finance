import { Request, Response, NextFunction } from "express";
import { ZodError, ZodType } from "zod";
import { AppError } from "../utils/errors";

type SchemaShape = {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
};

export function validate(schema: SchemaShape) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schema.body) {
        req.body = await schema.body.parseAsync(req.body);
      }
      if (schema.query) {
        req.query = (await schema.query.parseAsync(req.query)) as Request["query"];
      }
      if (schema.params) {
        req.params = (await schema.params.parseAsync(req.params)) as Request["params"];
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(new AppError("Validation failed", 400, "VALIDATION_ERROR", error.flatten()));
        return;
      }
      next(error);
    }
  };
}
