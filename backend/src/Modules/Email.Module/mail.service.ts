import { mailTransporter } from "./mail.config.ts.js";
import config from "../../config/config.js";

interface SendMailInput {
    to: string;
    subject: string;
    html: string;
}

export const sendMail = async ({
    to,
    subject,
    html,
}: SendMailInput): Promise<boolean> => {

    try {
        await mailTransporter.sendMail({
            from: `"My Application" <${config.GMAIL_FROM}>`,
            to,
            subject,
            html,
        });

        return true;

    } catch (error) {
        console.error("Email sending failed:", error);
        return false;
    }
};