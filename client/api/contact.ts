import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(200).optional(),
  service: z.string().trim().min(1).max(100),
  budget: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10).max(5000),
});

/**
 * Sends the quote form to our inbox through SMTP (Gmail by default).
 * Needs two environment variables on Vercel:
 *   SMTP_USER – the Gmail address
 *   SMTP_PASS – a Google "app password", not the normal password
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "Invalid form data" });
  }

  const user = process.env.SMTP_USER;
  // Google shows app passwords in groups of four; the spaces are not part of it.
  const pass = process.env.SMTP_PASS?.replace(/\s/g, "");
  if (!user || !pass) {
    console.error("Contact API: SMTP_USER or SMTP_PASS is missing");
    return res.status(503).json({ ok: false, error: "Email is not configured" });
  }

  const { name, email, company, service, budget, message } = parsed.data;
  const port = Number(process.env.SMTP_PORT ?? 465);

  try {
    await nodemailer
      .createTransport({
        host: process.env.SMTP_HOST ?? "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user, pass },
      })
      .sendMail({
        from: { name: "DevByLand website", address: user },
        to: process.env.CONTACT_TO ?? "devbyland@gmail.com",
        replyTo: { name, address: email },
        subject: `DevByLand quote: ${service} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || "-"}`,
          `Project: ${service}`,
          `Budget: ${budget || "-"}`,
          "",
          message,
        ].join("\n"),
      });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact API failed:", err);
    return res.status(500).json({ ok: false, error: "Sending failed" });
  }
}
