import nodemailer from "nodemailer";
import { WELCOME_EMAIL_TEMPLATE } from "./templates";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NODEMAILER_EMAIL!,
    pass: process.env.NODEMAILER_PASSWORD!,
  },
});

export const sendWelcomeEmail = async ({
  name,
  email,
  intro,
}: WelcomeEmailData) => {
  try {
    const htmlTemplate = WELCOME_EMAIL_TEMPLATE.replace("{{name}}", name).replace(
      "{{intro}}",
      intro,
    );

    const mailOptions = {
      from: '"stoX"<kargotrasahil@gmail.com>',
      to: email,
      subject: "Welcome to stoX! 🎉",
      html: htmlTemplate,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Welcome email sent successfully:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Failed to send welcome email:", error);
    throw error;
  }
};
