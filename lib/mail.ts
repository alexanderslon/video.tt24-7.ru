import nodemailer from "nodemailer";

export async function sendHtmlMail(subject: string, html: string): Promise<void> {
  const to = process.env.MAIL_TO || "video24-7@inbox.ru";

  if (!process.env.SMTP_HOST) {
    console.warn(
      "[mail] SMTP_HOST не задан — письмо не отправлено. Тема:",
      subject
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_SECURE === "true",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          }
        : undefined,
  });

  const host =
    process.env.MAIL_FROM_DOMAIN ||
    process.env.NEXT_PUBLIC_SITE_HOST ||
    "localhost";

  await transporter.sendMail({
    from: process.env.MAIL_FROM || `zakaz@${host}`,
    to,
    subject,
    html,
  });
}
