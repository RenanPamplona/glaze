interface BookingConfirmationData {
  clientName: string
  serviceName: string
  eventDate: string
  eventTime?: string
  venueName?: string
  depositAmount: number
  totalAmount: number
  intakeUrl?: string
}

export function renderBookingConfirmation(data: BookingConfirmationData): string {
  const {
    clientName,
    serviceName,
    eventDate,
    eventTime,
    venueName,
    depositAmount,
    totalAmount,
    intakeUrl,
  } = data

  const firstName = clientName.split(' ')[0]

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your booking is confirmed</title>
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

                    <!-- Heading -->
                    <p style="margin:0 0 8px;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#1C1714;letter-spacing:-0.01em;">
                      You're booked! ✨
                    </p>
                    <p style="margin:0 0 28px;font-size:15px;color:#6B5B4E;line-height:1.6;">
                      Hi ${firstName}, your appointment has been confirmed. We can't wait to see you!
                    </p>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <!-- Booking details -->
                    <p style="margin:0 0 16px;font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.1em;text-transform:uppercase;">
                      Appointment Details
                    </p>

                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;color:#9C8B7E;">Service</span>
                        </td>
                        <td align="right" style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">${serviceName}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;color:#9C8B7E;">Date</span>
                        </td>
                        <td align="right" style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">${eventDate}</span>
                        </td>
                      </tr>
                      ${eventTime ? `
                      <tr>
                        <td style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;color:#9C8B7E;">Time</span>
                        </td>
                        <td align="right" style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">${eventTime}</span>
                        </td>
                      </tr>` : ''}
                      ${venueName ? `
                      <tr>
                        <td style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;color:#9C8B7E;">Venue</span>
                        </td>
                        <td align="right" style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">${venueName}</span>
                        </td>
                      </tr>` : ''}
                      <tr>
                        <td style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;color:#9C8B7E;">Deposit paid</span>
                        </td>
                        <td align="right" style="padding:10px 0;border-bottom:1px solid #F5EDE0;">
                          <span style="font-size:13px;font-weight:600;color:#5A7A5A;">$${depositAmount.toFixed(2)} ✓</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:10px 0;">
                          <span style="font-size:13px;color:#9C8B7E;">Balance due</span>
                        </td>
                        <td align="right" style="padding:10px 0;">
                          <span style="font-size:13px;font-weight:500;color:#1C1714;">$${(totalAmount - depositAmount).toFixed(2)}</span>
                        </td>
                      </tr>
                    </table>

                    ${intakeUrl ? `
                    <!-- Intake CTA -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="background:#FDF8F2;border:1px solid #F0E4CE;border-radius:12px;margin-bottom:28px;">
                      <tr>
                        <td style="padding:20px 24px;">
                          <p style="margin:0 0 6px;font-family:Georgia,serif;font-size:16px;color:#1C1714;">One quick step</p>
                          <p style="margin:0 0 16px;font-size:13px;color:#6B5B4E;line-height:1.6;">
                            Please complete your intake form so I can prepare personalized looks for you.
                            It only takes 2 minutes!
                          </p>
                          <a href="${intakeUrl}" style="display:inline-block;background:#C9A96E;color:#FFFFFF;font-size:13px;font-weight:600;letter-spacing:0.04em;text-decoration:none;padding:10px 22px;border-radius:8px;">
                            Complete Intake Form →
                          </a>
                        </td>
                      </tr>
                    </table>
                    ` : ''}

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <p style="margin:0;font-size:13px;color:#9C8B7E;line-height:1.7;">
                      Questions? Simply reply to this email and I'll get back to you shortly.<br/>
                      See you on <strong style="color:#1C1714;">${eventDate}</strong>!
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
