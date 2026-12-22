import jwt, { JwtPayload, Secret, SignOptions } from "jsonwebtoken";
import config from "../config/config.js";
import { UserRole } from "../database/db.types.js";
import type {AuthUserResponse } from '@saas/shared';


const JWT_SECRET: Secret = config.JWT_SECRET;
const DEFAULT_EXPIRES_IN = (config.JWT_EXPIRES_IN || "15m") as SignOptions["expiresIn"];

if (!JWT_SECRET) {
  throw new Error("FATAL: JWT_SECRET is not defined in configuration.");
}

// export interface AuthUserResponse extends JwtPayload 

/**
 * Signs a new JWT with user identity and role.
 * Defaults to config.JWT_EXPIRES_IN (or "15m" if unset).
 */
export function signToken(
  payload: Omit<AuthUserResponse, keyof JwtPayload>,
  expiresIn: SignOptions["expiresIn"] = DEFAULT_EXPIRES_IN
): string {
  const options: SignOptions = {
    expiresIn,
  };

  return jwt.sign(payload, JWT_SECRET, options);
}

/**
 * Verifies a JWT signature and returns the typed AuthUserResponse.
 * Throws JsonWebTokenError or TokenExpiredError if invalid.
 */
export function verifyToken(token: string): AuthUserResponse {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid token payload format.");
  }

  return decoded as AuthUserResponse;
}

/**
 * Decodes a JWT without verifying its signature (useful for reading `exp` on expired tokens).
 */
export function decodeToken(token: string): AuthUserResponse | null {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded === "string") {
    return null;
  }

  return decoded as AuthUserResponse;
}
