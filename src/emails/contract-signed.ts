interface ContractSignedData {
  clientName: string
  signedAt?: string | Date | null
  pdfUrl?: string | null
}

export function renderContractSigned(data: ContractSignedData): string {
  const { clientName, signedAt, pdfUrl } = data
  const firstName = clientName.split(' ')[0]

  const formattedDate = signedAt
    ? new Date(signedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contract signed</title>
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

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:40px 40px 32px;">

                    <!-- Check icon area -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr>
                        <td align="center">
                          <div style="display:inline-block;width:56px;height:56px;border-radius:50%;background:#EDF7ED;text-align:center;line-height:56px;font-size:28px;">
                            ✓
                          </div>
                        </td>
                      </tr>
                    </table>

                    <p style="margin:0 0 8px;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#1C1714;text-align:center;">
                      Contract signed!
                    </p>
                    <p style="margin:0 0 28px;font-size:15px;color:#6B5B4E;line-height:1.7;text-align:center;">
                      Hi ${firstName}, your service agreement has been signed and is on record.
                    </p>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <!-- Details -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;color:#9C8B7E;">Signed by</span>
                        </td>
                        <td align="right" style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">${clientName}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:10px 0;">
                          <span style="font-size:13px;color:#9C8B7E;">Signed on</span>
                        </td>
                        <td align="right" style="padding:10px 0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">${formattedDate}</span>
                        </td>
                      </tr>
                    </table>

                    ${pdfUrl ? `
                    <!-- Download CTA -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td align="center">
                          <a href="${pdfUrl}"
                            style="display:inline-block;background:#FDFAF7;border:1px solid #C9A96E;color:#C9A96E;font-size:13px;font-weight:600;letter-spacing:0.04em;text-decoration:none;padding:10px 24px;border-radius:8px;">
                            Download PDF Copy →
                          </a>
                        </td>
                      </tr>
                    </table>
                    ` : ''}

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <p style="margin:0;font-size:13px;color:#9C8B7E;line-height:1.7;text-align:center;">
                      A copy of this agreement has been sent to both you and your artist.<br/>
                      Reply to this email if you have any questions.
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
