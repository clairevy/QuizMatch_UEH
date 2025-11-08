import nodemailer from "nodemailer";

export async function sendMail({ to, subject, html, text }) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_PASS;
  if (!user || !pass) {
    console.warn("GMAIL_USER/PASS not set; skipping sendMail (dev)");
    return { ok: false, info: "no-creds" };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const info = await transporter.sendMail({
    from: user,
    to,
    subject,
    text,
    html,
  });
  return { ok: true, info };
}
