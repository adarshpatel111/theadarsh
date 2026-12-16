// ~/utils/email.ts
import nodemailer from "nodemailer";

type EmailFormData = {
  name: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  subject: FormDataEntryValue | null;
  message: FormDataEntryValue | null;
};

type SendEmailProps = {
  formData: EmailFormData;
};

export type SendEmailResult = {
  success: true;
  provider: "nodemailer";
  id: string | undefined;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/* ------------------------------------------------------------------ */
/*  Inbox preview helpers                                             */
/* ------------------------------------------------------------------ */

/** Subject line shown in the inbox list — scannable from outside */
function buildSubject(name: string, subject: string) {
  const cleanName = (name || "Someone").trim();
  const cleanSubject = subject.trim();
  return cleanSubject
    ? `${cleanName} — ${cleanSubject}`
    : `${cleanName} sent a message`;
}

/** Preheader — invisible in the body, shown in the inbox preview */
function buildPreheader(name: string, email: string, message: string) {
  const firstLine = message.split(/\r?\n/)[0].slice(0, 95).trim();
  const ellipsis = message.length > 95 ? "…" : "";
  return `${firstLine}${ellipsis} — reply to ${name || "sender"} (${email})`;
}

function formatTime() {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/* ------------------------------------------------------------------ */
/*  HTML template                                                     */
/* ------------------------------------------------------------------ */

function buildHtml(
  name: string,
  email: string,
  subject: string,
  message: string,
  preheader: string,
) {
  const safeName = escapeHtml(name || "Anonymous");
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || "No subject");
  const safeMessage = escapeHtml(message);
  const initial = (name || "?").trim().charAt(0).toUpperCase() || "?";

  const time = formatTime();
  const replyHref = `mailto:${email}?subject=${encodeURIComponent(
    `Re: ${subject || "your message"}`,
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light only" />
  <title>${escapeHtml(buildSubject(name, subject))}</title>
  <style>
    @media (max-width: 600px) {
      .container { width: 100% !important; border-radius: 0 !important; }
      .px { padding-left: 20px !important; padding-right: 20px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <!-- PREHEADER: invisible in the email, shows in inbox preview -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:#ffffff;">
    ${escapeHtml(preheader)}&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;">
    <tr>
      <td align="center" style="padding:40px 16px;">

        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.05),0 8px 24px rgba(0,0,0,0.04);">

          <!-- Header strip -->
          <tr>
            <td class="px" style="padding:20px 32px;border-bottom:1px solid #f4f4f5;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-size:11px;font-weight:700;color:#18181b;letter-spacing:1.5px;text-transform:uppercase;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">
                    New Message
                  </td>
                  <td align="right" style="font-size:12px;color:#71717a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;white-space:nowrap;">
                    ${escapeHtml(time)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sender -->
          <tr>
            <td class="px" style="padding:28px 32px 20px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="56" valign="top" style="padding-right:14px;">
                    <div style="width:52px;height:52px;border-radius:26px;background-color:#f4f4f5;text-align:center;line-height:52px;font-size:22px;font-weight:600;color:#18181b;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">
                      ${escapeHtml(initial)}
                    </div>
                  </td>
                  <td valign="middle">
                    <div style="font-size:16px;font-weight:600;color:#18181b;line-height:1.4;">
                      ${safeName}
                    </div>
                    <a href="mailto:${safeEmail}" style="font-size:13px;color:#3b82f6;text-decoration:none;word-break:break-all;">
                      ${safeEmail}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Subject -->
          <tr>
            <td class="px" style="padding:0 32px 20px 32px;">
              <div style="font-size:10px;font-weight:700;color:#71717a;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:8px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">
                Subject
              </div>
              <div style="font-size:15px;color:#18181b;line-height:1.5;font-weight:500;">
                ${safeSubject}
              </div>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td class="px" style="padding:0 32px 28px 32px;">
              <div style="font-size:10px;font-weight:700;color:#71717a;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:10px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">
                Message
              </div>
              <div style="padding:16px 20px;background-color:#fafafa;border-radius:10px;border-left:3px solid #3b82f6;font-size:14px;color:#3f3f46;line-height:1.7;white-space:pre-wrap;word-break:break-word;">
${safeMessage}
              </div>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td class="px" style="padding:0 32px 32px 32px;">
              <a href="${replyHref}" style="display:inline-block;padding:11px 22px;background-color:#18181b;color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:500;line-height:1;">
                Reply to ${safeName} →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="px" style="padding:20px 32px;background-color:#fafafa;border-top:1px solid #f4f4f5;font-size:12px;color:#71717a;text-align:center;line-height:1.7;">
              Sent via <strong style="color:#3f3f46;">theadarsh.vercel.app</strong> contact form<br/>
              Replying directly to this email will reach ${safeName}
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`;
}

/* ------------------------------------------------------------------ */
/*  Plain-text fallback                                               */
/* ------------------------------------------------------------------ */

function buildText(
  name: string,
  email: string,
  subject: string,
  message: string,
) {
  return [
    `New message from ${name || "Anonymous"}`,
    ``,
    `From: ${name} <${email}>`,
    `Subject: ${subject || "No subject"}`,
    ``,
    `---`,
    ``,
    message,
    ``,
    `---`,
    ``,
    `Reply directly to this email to reach ${name}.`,
    `Sent via theadarsh.vercel.app contact form.`,
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/*  Send                                                              */
/* ------------------------------------------------------------------ */

export const sendEmail = async ({
  formData,
}: SendEmailProps): Promise<SendEmailResult> => {
  const name = String(formData.name ?? "").trim();
  const email = String(formData.email ?? "").trim();
  const subject = String(formData.subject ?? "").trim();
  const message = String(formData.message ?? "").trim();

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const receiver = process.env.EMAIL_RECEIVER;

  if (!user || !pass || !receiver) {
    throw new Error(
      "Email not configured. Set EMAIL_USER, EMAIL_PASS, EMAIL_RECEIVER.",
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const preheader = buildPreheader(name, email, message);

  const info = await transporter.sendMail({
    from: `"Adarsh Patel · Contact Form" <${user}>`,
    to: receiver,
    replyTo: email,
    subject: buildSubject(name, subject),
    text: buildText(name, email, subject, message),
    html: buildHtml(name, email, subject, message, preheader),
  });

  console.log("[email] sent:", { messageId: info.messageId });
  return { success: true, provider: "nodemailer", id: info.messageId };
};