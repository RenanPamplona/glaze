interface ReminderD1ClientData {
  clientName: string
  muaName: string
  serviceName: string
  eventDate: string
  eventTime?: string
  venueName?: string
  balanceDue?: number
}

export function renderReminderD1Client(data: ReminderD1ClientData): string {
  const { clientName, muaName, serviceName, eventDate, eventTime, venueName, balanceDue } = data
  const firstName = clientName.split(' ')[0]

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tomorrow is your appointment</title>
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
                          <span style="font-size:12px;font-weight:600;color:#C9A96E;letter-spacing:0.06em;">TOMORROW ✨</span>
                        </td>
                      </tr>
                    </table>

                    <p style="margin:0 0 8px;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#1C1714;">
                      It's almost time, ${firstName}!
                    </p>
                    <p style="margin:0 0 28px;font-size:15px;color:#6B5B4E;line-height:1.7;">
                      Your appointment is tomorrow. I can't wait! Here's everything you need to know for the day.
                    </p>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <!-- Appointment details -->
                    <p style="margin:0 0 14px;font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.1em;text-transform:uppercase;">
                      Your Appointment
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
                      ${balanceDue && balanceDue > 0 ? `
                      <tr>
                        <td style="padding:10px 0;">
                          <span style="font-size:13px;color:#9C8B7E;">Balance due</span>
                        </td>
                        <td align="right" style="padding:10px 0;">
                          <span style="font-size:13px;font-weight:600;color:#B85C38;">$${balanceDue.toFixed(2)}</span>
                        </td>
                      </tr>` : ''}
                    </table>

                    <!-- Morning-of checklist -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="background:#FDF8F2;border:1px solid #F0E4CE;border-radius:12px;margin-bottom:28px;">
                      <tr>
                        <td style="padding:20px 24px;">
                          <p style="margin:0 0 12px;font-family:Georgia,serif;font-size:16px;color:#1C1714;">
                            Morning-of checklist
                          </p>
                          <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:12px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">
                                  <strong>Arrive with a clean, bare face</strong> — no makeup, please
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:12px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">
                                  Cleanse and apply your usual moisturizer
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:12px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">
                                  Get at least 8 hours of sleep tonight
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:12px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">
                                  Drink plenty of water — hydration shows!
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:12px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">
                                  Wear a button-down top if possible (easier to change)
                                </span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <p style="margin:0;font-size:13px;color:#9C8B7E;line-height:1.7;font-style:italic;">
                      See you tomorrow — it's going to be beautiful!<br/>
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
