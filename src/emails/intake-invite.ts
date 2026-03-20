interface IntakeInviteData {
  clientName: string
  muaName: string
  eventDate: string
  intakeUrl: string
}

export function renderIntakeInvite(data: IntakeInviteData): string {
  const { clientName, muaName, eventDate, intakeUrl } = data
  const firstName = clientName.split(' ')[0]

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>One quick step before your appointment</title>
</head>
<body style="margin:0;padding:0;background-color:#FDFAF7;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FDFAF7;">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <span style="font-family:Georgia,serif;font-size:22px;font-weight:600;color:#C9A96E;letter-spacing:0.08em;">Glaze</span>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td style="background:#FFFFFF;border-radius:16px;border:1px solid #E8DDD0;overflow:hidden;">

              <!-- Top accent bar -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:linear-gradient(90deg,#C9A96E,#E8C99A);height:4px;"></td>
                </tr>
              </table>

              <!-- Body -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:40px 40px 32px;">

                    <p style="margin:0 0 8px;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#1C1714;">
                      Hi ${firstName},
                    </p>
                    <p style="margin:0 0 24px;font-size:15px;color:#6B5B4E;line-height:1.7;">
                      I'm so excited to be your makeup artist for <strong style="color:#1C1714;">${eventDate}</strong>!
                      Before we meet, I'd love to learn a little more about your skin and style
                      so I can create the perfect look for you.
                    </p>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <!-- What to expect -->
                    <p style="margin:0 0 16px;font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.1em;text-transform:uppercase;">
                      What's inside
                    </p>

                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td style="padding:8px 0;vertical-align:top;width:20px;">
                          <span style="font-size:13px;color:#C9A96E;">✦</span>
                        </td>
                        <td style="padding:8px 0;">
                          <span style="font-size:13px;color:#4A3728;line-height:1.6;">Your skin type &amp; concerns</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;vertical-align:top;width:20px;">
                          <span style="font-size:13px;color:#C9A96E;">✦</span>
                        </td>
                        <td style="padding:8px 0;">
                          <span style="font-size:13px;color:#4A3728;line-height:1.6;">Any allergies or sensitivities</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;vertical-align:top;width:20px;">
                          <span style="font-size:13px;color:#C9A96E;">✦</span>
                        </td>
                        <td style="padding:8px 0;">
                          <span style="font-size:13px;color:#4A3728;line-height:1.6;">Inspiration looks you love</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;vertical-align:top;width:20px;">
                          <span style="font-size:13px;color:#C9A96E;">✦</span>
                        </td>
                        <td style="padding:8px 0;">
                          <span style="font-size:13px;color:#4A3728;line-height:1.6;">Takes only 2–3 minutes</span>
                        </td>
                      </tr>
                    </table>

                    <!-- CTA -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td>
                          <a href="${intakeUrl}"
                            style="display:inline-block;background:#C9A96E;color:#FFFFFF;font-size:14px;font-weight:600;letter-spacing:0.04em;text-decoration:none;padding:14px 32px;border-radius:10px;">
                            Complete My Intake Form →
                          </a>
                        </td>
                      </tr>
                    </table>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <p style="margin:0;font-size:13px;color:#9C8B7E;line-height:1.7;font-style:italic;">
                      Can't wait to meet you!<br/>
                      <strong style="font-style:normal;color:#4A3728;">${muaName}</strong>
                    </p>

                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top:24px;">
              <p style="margin:0;font-size:11px;color:#B8A898;">
                Sent via <span style="font-family:Georgia,serif;color:#C9A96E;">Glaze</span>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
