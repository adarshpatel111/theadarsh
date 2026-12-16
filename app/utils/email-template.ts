// ~/utils/email-template.ts
// Contact form email template — CSS-only logo (no images, works everywhere)

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const BRAND = {
  name: "TheAdarsh",
  initial: "A", // letter shown in the logo square
  site: "https://theadarsh.vercel.app",
  siteLabel: "theadarsh.vercel.app",
  github: "https://github.com/adarshpatel111",
  linkedin: "https://linkedin.com/in/adarsh-patel-5b219a376",
  ink: "#0a0a0a",
  inkSoft: "#3f3f46",
  muted: "#71717a",
  divider: "#f4f4f5",
  surface: "#fafafa",
  page: "#f4f4f5",
  accent: "#2563eb",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function formatTimestamp() {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function buildPreheader(payload: ContactPayload) {
  const firstLine = payload.message.split(/\r?\n/)[0].slice(0, 95).trim();
  const ellipsis = payload.message.length > 95 ? "…" : "";
  return `${firstLine}${ellipsis} — reply to ${payload.name || "sender"} (${payload.email})`;
}

/* ------------------------------------------------------------------ */
/*  HTML template                                                      */
/* ------------------------------------------------------------------ */

export function buildHtml(payload: ContactPayload) {
  const name = escapeHtml(payload.name || "Anonymous");
  const email = escapeHtml(payload.email);
  const subject = escapeHtml(payload.subject || "No subject");
  const message = escapeHtml(payload.message.trim());
  const initial =
    escapeHtml(
      (payload.name || "?").trim().charAt(0).toUpperCase() || "?",
    );

  const timestamp = formatTimestamp();
  const preheader = buildPreheader(payload);
  const replyHref = `mailto:${encodeURIComponent(
    payload.email,
  )}?subject=${encodeURIComponent(
    `Re: ${payload.subject || "your message"}`,
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light only" />
  <title>${escapeHtml(buildSubject(payload))}</title>
  <style>
    @media (max-width: 600px) {
      .container { width: 100% !important; border-radius: 0 !important; }
      .px { padding-left: 20px !important; padding-right: 20px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:${BRAND.page};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <!-- PREHEADER: invisible in body, shown in inbox preview -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:${BRAND.page};">
    ${escapeHtml(preheader)}&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${BRAND.page};">
    <tr>
      <td align="center" style="padding:40px 16px;">

        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;">

          <!-- ============ BRAND HEADER (CSS-only logo) ============ -->
          <tr>
            <td class="px" style="padding:24px 32px;border-bottom:1px solid ${BRAND.divider};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding:0;">
                          <div style="width:40px;height:40px;background-color:${BRAND.ink};border-radius:8px;text-align:center;line-height:40px;font-size:20px;font-weight:700;color:#ffffff;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;">
                            ${escapeHtml(BRAND.initial)}
                          </div>
                        </td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="font-size:18px;font-weight:700;color:${BRAND.ink};letter-spacing:-0.01em;line-height:1.2;">
                            ${escapeHtml(BRAND.name)}
                          </div>
                          <div style="font-size:11px;color:${BRAND.muted};letter-spacing:0.15em;text-transform:uppercase;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;margin-top:3px;">
                            Contact Form
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:${BRAND.muted};white-space:nowrap;">
                    ${escapeHtml(timestamp)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ FROM ============ -->
          <tr>
            <td class="px" style="padding:28px 32px 24px 32px;">
              <div style="font-size:10px;font-weight:700;color:${BRAND.muted};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;">
                From
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="52" valign="top" style="padding-right:14px;">
                    <div style="width:48px;height:48px;border-radius:24px;background-color:${BRAND.surface};text-align:center;line-height:48px;font-size:20px;font-weight:700;color:${BRAND.ink};font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;">
                      ${initial}
                    </div>
                  </td>
                  <td valign="middle">
                    <div style="font-size:16px;font-weight:600;color:${BRAND.ink};line-height:1.35;">
                      ${name}
                    </div>
                    <a href="mailto:${email}" style="font-size:13px;color:${BRAND.accent};text-decoration:none;line-height:1.45;word-break:break-all;">
                      ${email}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ SUBJECT ============ -->
          <tr>
            <td class="px" style="padding:0 32px 24px 32px;">
              <div style="font-size:10px;font-weight:700;color:${BRAND.muted};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:8px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;">
                Subject
              </div>
              <div style="font-size:15px;color:${BRAND.ink};line-height:1.5;font-weight:500;">
                ${subject}
              </div>
            </td>
          </tr>

          <!-- ============ MESSAGE ============ -->
          <tr>
            <td class="px" style="padding:0 32px 28px 32px;">
              <div style="font-size:10px;font-weight:700;color:${BRAND.muted};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:10px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;">
                Message
              </div>
              <div style="padding:16px 20px;background-color:${BRAND.surface};border-radius:10px;border-left:3px solid ${BRAND.accent};font-size:14px;color:${BRAND.inkSoft};line-height:1.7;white-space:pre-wrap;word-break:break-word;">${message}</div>
            </td>
          </tr>

          <!-- ============ REPLY CTA ============ -->
          <tr>
            <td class="px" style="padding:0 32px 32px 32px;">
              <a href="${replyHref}" style="display:inline-block;padding:12px 22px;background-color:${BRAND.ink};color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:500;line-height:1;">
                Reply to ${name} →
              </a>
            </td>
          </tr>

          <!-- ============ FOOTER ============ -->
          <tr>
            <td class="px" style="padding:24px 32px;background-color:${BRAND.surface};border-top:1px solid ${BRAND.divider};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="padding-bottom:12px;">
                    <a href="${BRAND.site}" style="font-size:12px;color:${BRAND.ink};font-weight:600;text-decoration:none;letter-spacing:0.02em;">${escapeHtml(BRAND.siteLabel)}</a>
                    <span style="color:${BRAND.muted};font-size:12px;padding:0 8px;">·</span>
                    <a href="${BRAND.github}" style="font-size:12px;color:${BRAND.muted};text-decoration:none;">GitHub</a>
                    <span style="color:${BRAND.muted};font-size:12px;padding:0 8px;">·</span>
                    <a href="${BRAND.linkedin}" style="font-size:12px;color:${BRAND.muted};text-decoration:none;">LinkedIn</a>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="font-size:11px;color:${BRAND.muted};line-height:1.7;">
                    Sent via the contact form on ${escapeHtml(BRAND.siteLabel)}<br/>
                    Replying directly to this email reaches ${name}
                  </td>
                </tr>
              </table>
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
/*  Plain-text fallback                                                */
/* ------------------------------------------------------------------ */

export function buildText(payload: ContactPayload) {
  return [
    `${BRAND.name} — New contact form submission`,
    ``,
    `From: ${payload.name || "Anonymous"} <${payload.email}>`,
    `Subject: ${payload.subject || "No subject"}`,
    ``,
    `— — — — — — — — — — — — — — — — — — — —`,
    ``,
    payload.message,
    ``,
    `— — — — — — — — — — — — — — — — — — — —`,
    ``,
    `Reply directly to this email to reach ${payload.name || "the sender"}.`,
    `Sent via ${BRAND.siteLabel} contact form.`,
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/*  Subject                                                            */
/* ------------------------------------------------------------------ */

export function buildSubject(payload: ContactPayload) {
  const name = (payload.name || "Someone").trim();
  const subject = (payload.subject || "").trim();
  return subject ? `${name} — ${subject}` : `${name} sent a message`;
}