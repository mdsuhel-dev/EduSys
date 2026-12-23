import bcrypt from "bcrypt";
import config from "../config/config.js";

const SALT_ROUNDS = config.SALT_ROUNDS;

export async function hashPassword(password: string): Promise<string> {
  // Bcrypt silently truncates inputs exceeding 72 UTF-8 bytes
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Password cannot exceed 72 bytes.");
  }

  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}
