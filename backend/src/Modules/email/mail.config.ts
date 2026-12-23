import nodemailer from "nodemailer";
import config from "../../config/config.js";

export const mailTransporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,

    auth: {
        user: config.GMAIL_USER,
        pass: config.GMAIL_APP_PASSWORD,
    },
});