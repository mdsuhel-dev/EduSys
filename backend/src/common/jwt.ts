import jwt, { type JwtPayload, type Secret, type SignOptions } from "jsonwebtoken";
import config from "../config/config.js";
import type { AuthUser } from '@saas/shared';


const JWT_SECRET: Secret = config.JWT_SECRET;
const DEFAULT_EXPIRES_IN = (config.JWT_EXPIRES_IN || "15m") as SignOptions["expiresIn"];

if (!JWT_SECRET) {
  throw new Error("FATAL: JWT_SECRET is not defined in configuration.");
}

/**
 * Signs a new JWT with user identity and role.
 * Defaults to config.JWT_EXPIRES_IN (or "15m" if unset).
 */
export function signToken(
  payload: AuthUser,
  expiresIn: SignOptions["expiresIn"] = DEFAULT_EXPIRES_IN
): string {
  const options: SignOptions = {
    expiresIn,
  };

  return jwt.sign(payload, JWT_SECRET, options);
}

/**
 * Throws JsonWebTokenError or TokenExpiredError if invalid.
 */
export function verifyToken(token: string): AuthUser & JwtPayload {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid token payload format.");
  }

  return decoded as AuthUser & JwtPayload;
}

/**
 * Decodes a JWT without verifying its signature (useful for reading `exp` on expired tokens).
 */
export function decodeToken(token: string): (AuthUser & JwtPayload) | null {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded === "string") {
    return null;
  }

  return decoded as AuthUser & JwtPayload;
}
