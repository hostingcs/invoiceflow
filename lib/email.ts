import { Resend } from "resend";
import { prisma } from "./db";

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

interface SendArgs {
  to: string;
  subject: string;
  html: string;
  text?: string;
  type: string;
  userId?: string | null;
  invoiceId?: string | null;
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
  type,
  userId,
  invoiceId,
}: SendArgs) {
  const from = process.env.EMAIL_FROM || "InvoiceFlow <onboarding@resend.dev>";
  const resend = getResend();

  if (!resend) {
    console.log(
      `[email:dev] (not sending, RESEND_API_KEY empty) to=${to} subject="${subject}"`
    );
    await prisma.emailLog
      .create({
        data: {
          userId: userId ?? null,
          toEmail: to,
          fromEmail: from,
          subject,
          type,
          status: "dev_only",
          invoiceId: invoiceId ?? null,
        },
      })
      .catch(() => undefined);
    return { ok: true as const, id: null, dev: true as const };
  }

  try {
    const res = await resend.emails.send({
      from,
      to,
      subject,
      html,
      text: text ?? undefined,
    });
    if (res.error) throw new Error(res.error.message);
    await prisma.emailLog
      .create({
        data: {
          userId: userId ?? null,
          toEmail: to,
          fromEmail: from,
          subject,
          type,
          status: "sent",
          providerId: res.data?.id ?? null,
          invoiceId: invoiceId ?? null,
        },
      })
      .catch(() => undefined);
    return { ok: true as const, id: res.data?.id ?? null };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await prisma.emailLog
      .create({
        data: {
          userId: userId ?? null,
          toEmail: to,
          fromEmail: from,
          subject,
          type,
          status: "failed",
          error: msg,
          invoiceId: invoiceId ?? null,
        },
      })
      .catch(() => undefined);
    return { ok: false as const, error: msg };
  }
}

function baseUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

function wrap(title: string, body: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
  </head>
  <body style="margin:0;padding:24px;background:#f7f7f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:32px;border:1px solid #e4e4e7;">
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:24px;">
            <div style="width:24px;height:24px;border-radius:7px;background:linear-gradient(180deg,#7b6df0,#3f34a8);"></div>
            <span style="font-weight:600;font-size:15px;letter-spacing:-0.01em;">InvoiceFlow</span>
          </div>
          ${body}
          <hr style="border:none;border-top:1px solid #eee;margin:32px 0 16px" />
          <p style="font-size:12px;color:#71717a;margin:0;">
            Sent by InvoiceFlow · ${baseUrl()}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function welcomeEmail({ name }: { name: string | null }) {
  const displayName = name?.split(" ")[0] || "there";
  const body = `
    <h1 style="font-size:28px;line-height:1.2;margin:0 0 16px;font-family:Georgia,serif;font-weight:400;">Welcome, ${displayName}.</h1>
    <p style="font-size:15px;line-height:1.6;color:#3f3f46;margin:0 0 16px;">
      You're in. InvoiceFlow is ready whenever your first invoice is.
    </p>
    <p style="font-size:15px;line-height:1.6;color:#3f3f46;margin:0 0 24px;">
      Head to your dashboard to set up your business details — they'll appear on every invoice you send.
    </p>
    <p style="margin:0 0 24px;">
      <a href="${baseUrl()}/dashboard" style="display:inline-block;padding:12px 20px;background:#3f34a8;color:#fff;text-decoration:none;border-radius:999px;font-size:14px;font-weight:500;">Open dashboard</a>
    </p>
    <p style="font-size:14px;line-height:1.6;color:#52525b;margin:0;">
      Questions? Just reply to this email.
    </p>`;
  return {
    subject: "Welcome to InvoiceFlow",
    html: wrap("Welcome", body),
  };
}

export function invoiceEmail({
  businessName,
  number,
  total,
  currency,
  dueDate,
  invoiceUrl,
  message,
}: {
  businessName: string;
  number: string;
  total: string;
  currency: string;
  dueDate: string;
  invoiceUrl: string;
  message?: string;
}) {
  const body = `
    <h1 style="font-size:24px;line-height:1.2;margin:0 0 8px;font-family:Georgia,serif;font-weight:400;">Invoice ${number}</h1>
    <p style="font-size:14px;color:#71717a;margin:0 0 20px;">from ${businessName}</p>
    ${
      message
        ? `<p style="font-size:15px;line-height:1.6;color:#3f3f46;margin:0 0 20px;white-space:pre-line;">${escapeHtml(message)}</p>`
        : ""
    }
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #e4e4e7;border-radius:12px;padding:20px;margin:0 0 24px;">
      <tr>
        <td style="font-size:13px;color:#71717a;">Amount due</td>
        <td align="right" style="font-size:24px;font-weight:500;color:#18181b;font-family:Georgia,serif;">${total} ${currency}</td>
      </tr>
      <tr>
        <td style="font-size:13px;color:#71717a;padding-top:6px;">Due date</td>
        <td align="right" style="font-size:13px;color:#18181b;padding-top:6px;">${dueDate}</td>
      </tr>
    </table>
    <p style="margin:0 0 24px;">
      <a href="${invoiceUrl}" style="display:inline-block;padding:12px 20px;background:#3f34a8;color:#fff;text-decoration:none;border-radius:999px;font-size:14px;font-weight:500;">View invoice</a>
    </p>
    <p style="font-size:13px;line-height:1.6;color:#71717a;margin:0;">
      Thanks for your business. If you have questions, reply to this email.
    </p>`;
  return {
    subject: `Invoice ${number} from ${businessName}`,
    html: wrap(`Invoice ${number}`, body),
  };
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
