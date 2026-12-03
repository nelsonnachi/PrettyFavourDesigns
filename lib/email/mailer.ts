import "server-only";

import nodemailer from "nodemailer";

type EmailMessage = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

export async function sendEmail(message: EmailMessage): Promise<void> {
  const host = process.env.SMTP_HOST;
  const portValue = process.env.SMTP_PORT;
  const from = process.env.SMTP_FROM;
  const username = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !portValue || !from) {
    throw new Error(
      "SMTP_HOST, SMTP_PORT, and SMTP_FROM must be configured",
    );
  }

  const port = Number(portValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid TCP port");
  }

  if ((username && !password) || (!username && password)) {
    throw new Error(
      "SMTP_USER and SMTP_PASSWORD must be configured together",
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    ...(username && password
      ? { auth: { user: username, pass: password } }
      : {}),
  });

  await transporter.sendMail({
    from,
    ...message,
  });
}
