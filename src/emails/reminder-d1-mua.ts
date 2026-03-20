interface AppointmentSummary {
  clientName: string
  serviceName: string
  eventTime?: string
  venueName?: string
  skinType?: string
  skinConcerns?: string[]
  balanceDue?: number
  balancePaid?: boolean
  notes?: string
}

interface ReminderD1MuaData {
  muaName: string
  eventDate: string
  appointments: AppointmentSummary[]
}

export function renderReminderD1Mua(data: ReminderD1MuaData): string {
  const { muaName, eventDate, appointments } = data
  const firstName = muaName.split(' ')[0]

  const appointmentRows = appointments.map(apt => `
    <table width="100%" cellpadding="0" cellspacing="0"
      style="background:#FDFAF7;border:1px solid #E8DDD0;border-radius:12px;margin-bottom:12px;">
      <tr>
        <td style="padding:18px 20px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td>
                <p style="margin:0 0 2px;font-size:15px;font-weight:600;color:#1C1714;">${apt.clientName}</p>
                <p style="margin:0;font-size:13px;color:#9C8B7E;">${apt.serviceName}${apt.eventTime ? ` · ${apt.eventTime}` : ''}</p>
              </td>
              ${apt.balanceDue && !apt.balancePaid ? `
              <td align="right" style="vertical-align:top;">
                <span style="font-size:12px;font-weight:600;color:#B85C38;background:#FEF3EE;border:1px solid #F5C6A8;border-radius:6px;padding:3px 8px;">
                  $${apt.balanceDue.toFixed(2)} due
                </span>
              </td>` : apt.balancePaid ? `
              <td align="right" style="vertical-align:top;">
                <span style="font-size:12px;font-weight:600;color:#5A7A5A;background:#EDF7ED;border:1px solid #C1DFC1;border-radius:6px;padding:3px 8px;">
                  Paid ✓
                </span>
              </td>` : ''}
            </tr>
          </table>
          ${apt.venueName ? `
          <p style="margin:8px 0 0;font-size:12px;color:#9C8B7E;">📍 ${apt.venueName}</p>` : ''}
          ${apt.skinType ? `
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;">
            <tr>
              <td style="padding:10px 0 0;border-top:1px solid #F0E4CE;">
                <span style="font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.08em;text-transform:uppercase;">Client notes</span>
              </td>
            </tr>
            <tr>
              <td style="padding:6px 0 0;">
                <span style="font-size:12px;color:#4A3728;">Skin: ${apt.skinType}${apt.skinConcerns && apt.skinConcerns.length > 0 ? ` · ${apt.skinConcerns.join(', ')}` : ''}</span>
              </td>
            </tr>
            ${apt.notes ? `
            <tr>
              <td style="padding:4px 0 0;">
                <span style="font-size:12px;color:#4A3728;font-style:italic;">"${apt.notes}"</span>
              </td>
            </tr>` : ''}
          </table>` : ''}
        </td>
      </tr>
    </table>
  `).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tomorrow's appointments</title>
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

                    <!-- Countdown pill -->
                    <table cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr>
                        <td style="background:#FDF4E7;border:1px solid #F0E4CE;border-radius:100px;padding:6px 14px;">
                          <span style="font-size:12px;font-weight:600;color:#C9A96E;letter-spacing:0.06em;">TOMORROW'S SCHEDULE</span>
                        </td>
                      </tr>
                    </table>

                    <p style="margin:0 0 8px;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#1C1714;">
                      Ready for tomorrow, ${firstName}?
                    </p>
                    <p style="margin:0 0 28px;font-size:15px;color:#6B5B4E;line-height:1.7;">
                      Here's your complete rundown for <strong style="color:#1C1714;">${eventDate}</strong>.
                      ${appointments.length === 1
                        ? 'You have 1 appointment.'
                        : `You have ${appointments.length} appointments.`
                      }
                    </p>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <p style="margin:0 0 16px;font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.1em;text-transform:uppercase;">
                      Your Appointments
                    </p>

                    ${appointmentRows}

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <p style="margin:0;font-size:13px;color:#9C8B7E;line-height:1.7;">
                      Go get 'em — you're going to do amazing work! 💕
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
