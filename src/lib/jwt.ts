import jwt from "jsonwebtoken";
import { env } from "../config/env";

export type TokenPayload = {
  sub: string;
  role: "VIEWER" | "ANALYST" | "ADMIN";
};

export function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]
  });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
}
