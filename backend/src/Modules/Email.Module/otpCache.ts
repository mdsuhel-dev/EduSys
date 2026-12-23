
import { LRUCache } from "lru-cache";
import crypto from "node:crypto";

import config from "../../config/config.js";
import { sendOtpEmail } from "./otp.mail.js";

interface OtpEntry {
  otpHash: string;
  attempts: number;
}

const otpCache = new LRUCache<string, OtpEntry>({
  max: Number(config.CACHE_MAX),
  ttl: Number(config.TTL_MS),
});

const hashOtp = (otp: string): string =>
  crypto.createHash("sha256").update(otp).digest("hex");

export const otpStore = {

  /**
   * Generates and stores a new OTP.
   */
  generateAndSave(email: string): string {
    const otp = crypto.randomInt(100000, 1000000).toString();

    otpCache.set(email.toLowerCase(), {
      otpHash: hashOtp(otp),
      attempts: 0,
    });

    return otp;
  },

  /**
   * Generates an OTP and sends it through email.
   * Removes the cached OTP if email sending fails.
   */
  async generateAndSendOtp(email: string): Promise<boolean> {
    const otp = this.generateAndSave(email);

    try {
      const isSent = await sendOtpEmail(email, otp);

      if (!isSent) {
        this.delete(email);
        return false;
      }

      return true;

    } catch (error) {
      this.delete(email);

      console.error("OTP generation and sending failed:", error);

      return false;
    }
  },

  /**
   * Deletes an existing OTP.
   */
  delete(email: string): void {
    otpCache.delete(email.toLowerCase());
  },

  /**
   * Verifies OTP and tracks failed attempts.
   */
  verify(
    email: string,
    inputOtp: string,
    maxAttempts = Number(config.MAX_ATTEMPTS)
  ): boolean {

    const key = email.toLowerCase();
    const entry = otpCache.get(key);

    if (!entry) return false;

    if (entry.attempts >= maxAttempts) {
      this.delete(email);
      return false;
    }

    const isValid = entry.otpHash === hashOtp(inputOtp);

    if (isValid) {
      this.delete(email);
      return true;
    }

    entry.attempts++;

    otpCache.set(key, entry, { noUpdateTTL: true });

    return false;
  },
};
