import { sendMail } from "./mail.service.js";
// import { OTP_CONFIG } from "../../core/constants/otp.constants.js";
import config from "../../config/config.js";

export const sendOtpEmail = async (
  email: string,
  otp: string
): Promise<boolean> => {

  try {
    return await sendMail({
      to: email,
      subject: "Your Verification Code",

      html: `
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial; padding: 20px;">
          <h2>Email Verification</h2>

          <p>Your verification code is:</p>

          <h1 style="
            letter-spacing: 8px;
            color: #2563eb;
          ">
            ${otp}
          </h1>

          <p>This code expires in ${
            Number(config.TTL_MS) / 60000
          } minutes.</p>

          <p>If you didn't request this code,
          please ignore this email.</p>
        </body>
        </html>
      `,
    });

  } catch (error) {
    console.error("OTP email error:", error);
    return false;
  }
};