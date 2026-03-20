export type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive'

export type SkinConcern =
  | 'acne'
  | 'rosacea'
  | 'hyperpigmentation'
  | 'anti_aging'
  | 'dryness'
  | 'oiliness'
  | 'sensitivity'
  | 'dark_circles'
  | 'uneven_texture'
  | 'fine_lines'

interface PrepCardData {
  clientName: string
  muaName: string
  eventDate: string
  skinType?: SkinType
  skinConcerns?: SkinConcern[]
}

const SKIN_TYPE_TIPS: Record<SkinType, { headline: string; tips: string[] }> = {
  dry: {
    headline: 'Deep hydration is your best friend this week',
    tips: [
      'Use a rich moisturizer morning and evening — don\'t skip the night cream.',
      'Apply a hydrating sheet mask 2 days before the event for an extra boost.',
      'On the morning of, apply a lightweight moisturizer and let it fully absorb before I arrive.',
      'Avoid foaming or stripping cleansers — opt for a creamy, gentle formula.',
    ],
  },
  oily: {
    headline: 'Balance and control for a flawless finish',
    tips: [
      'Use a gentle, non-stripping cleanser twice daily to keep skin clean and balanced.',
      'Apply a light, oil-free moisturizer — yes, even oily skin needs hydration!',
      'On the morning of, skip heavy creams. A mattifying primer will be your best friend.',
      'Keep blotting papers on hand throughout the event for touch-ups.',
    ],
  },
  combination: {
    headline: 'Balance is key — treat each zone differently',
    tips: [
      'Moisturize dry areas (cheeks, temples) generously with a richer cream.',
      'Use a lightweight gel moisturizer on oily zones (T-zone) only.',
      'On event morning, focus hydration on cheeks and use a light blotting sheet on the T-zone before I arrive.',
      'Avoid heavy, all-over creams that can make the T-zone too shiny.',
    ],
  },
  normal: {
    headline: 'Your skin is already glowing — just maintain it',
    tips: [
      'You\'re lucky! Simply stick to your regular routine this week.',
      'Stay hydrated and get plenty of sleep — it really does show on your skin.',
      'On event morning, cleanse and apply a light moisturizer as usual.',
      'No need to over-treat — less is more for your skin type.',
    ],
  },
  sensitive: {
    headline: 'Gentle care this week — no surprises',
    tips: [
      'Be extra gentle. Avoid trying ANY new products in the days leading up to the event.',
      'No exfoliation of any kind this week — physical or chemical.',
      'Stick to your trusted, fragrance-free moisturizer.',
      'On event morning, cleanse with lukewarm (not hot!) water and apply your gentlest moisturizer.',
    ],
  },
}

const CONCERN_TIPS: Record<SkinConcern, string> = {
  rosacea: 'Avoid hot showers, spicy food, and alcohol for 48 hours before the event — these can trigger flushing.',
  acne: "Don't pick or pop anything in the days before — even if something appears overnight. I'll cover it beautifully, I promise.",
  hyperpigmentation: 'Apply SPF every morning this week, even indoors. UV exposure can darken hyperpigmentation.',
  anti_aging: 'Prioritize sleep this week — it\'s the most powerful anti-aging tool there is.',
  dryness: 'Double-layer your moisturizer at night: first apply a hydrating serum (hyaluronic acid), then seal it with your cream.',
  oiliness: 'Use a clay mask mid-week (not the night before!) to help control oil production.',
  sensitivity: 'Patch test nothing new. If your skin feels reactive at any point, reach out to me before the appointment.',
  dark_circles: 'Cold compresses in the morning can help reduce puffiness. Sleep with your head slightly elevated.',
  uneven_texture: 'A gentle enzyme mask mid-week (not the day before) can help smooth texture for a better makeup application.',
  fine_lines: 'Keep skin plump with hyaluronic acid and a rich eye cream. Drink at least 2L of water daily.',
}

export function renderPrepCard(data: PrepCardData): string {
  const { clientName, muaName, eventDate, skinType, skinConcerns } = data
  const firstName = clientName.split(' ')[0]

  const skinTips = skinType ? SKIN_TYPE_TIPS[skinType] : null
  const concernTipsList = (skinConcerns ?? [])
    .filter(c => CONCERN_TIPS[c])
    .map(c => CONCERN_TIPS[c])

  const skinTypeLabel: Record<SkinType, string> = {
    dry: 'Dry',
    oily: 'Oily',
    combination: 'Combination',
    normal: 'Normal',
    sensitive: 'Sensitive',
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your personalized skin prep guide</title>
</head>
<body style="margin:0;padding:0;background-color:#F7F0E6;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F7F0E6;">
    <tr>
      <td align="center" style="padding:48px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Logo header -->
          <tr>
            <td align="center" style="padding-bottom:36px;">
              <span style="font-family:Georgia,serif;font-size:22px;font-weight:600;color:#C9A96E;letter-spacing:0.08em;">Glaze</span>
            </td>
          </tr>

          <!-- Hero card -->
          <tr>
            <td style="background:linear-gradient(160deg,#C9A96E 0%,#8B6E47 100%);border-radius:20px 20px 0 0;padding:36px 40px;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:600;color:rgba(255,255,255,0.7);letter-spacing:0.12em;text-transform:uppercase;">
                Personalized for you by ${muaName}
              </p>
              <p style="margin:0 0 4px;font-family:Georgia,serif;font-size:34px;font-weight:400;color:#FFFFFF;line-height:1.2;letter-spacing:-0.01em;">
                Skin Prep Guide
              </p>
              <p style="margin:0;font-family:Georgia,serif;font-size:16px;color:rgba(255,255,255,0.75);font-style:italic;">
                For ${eventDate}
              </p>
            </td>
          </tr>

          <!-- Main card body -->
          <tr>
            <td style="background:#FFFFFF;border-radius:0 0 20px 20px;border:1px solid #E8DDD0;border-top:none;overflow:hidden;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:36px 40px 32px;">

                    <!-- Greeting -->
                    <p style="margin:0 0 6px;font-family:Georgia,serif;font-size:22px;font-weight:400;color:#1C1714;">
                      Hi ${firstName},
                    </p>
                    <p style="margin:0 0 28px;font-size:14px;color:#6B5B4E;line-height:1.7;">
                      I've put together this personalized guide based on your skin profile.
                      Following these steps will help ensure your makeup looks flawless and lasts all day.
                    </p>

                    ${skinTips ? `
                    <!-- Skin type section -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td>
                          <!-- Section header -->
                          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
                            <tr>
                              <td style="vertical-align:middle;">
                                <span style="font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.1em;text-transform:uppercase;">
                                  For your ${skinType ? skinTypeLabel[skinType] : ''} skin
                                </span>
                              </td>
                            </tr>
                          </table>

                          <!-- Headline -->
                          <p style="margin:0 0 14px;font-family:Georgia,serif;font-size:18px;color:#1C1714;line-height:1.4;">
                            ${skinTips.headline}
                          </p>

                          <!-- Tips -->
                          <table width="100%" cellpadding="0" cellspacing="0">
                            ${skinTips.tips.map(tip => `
                            <tr>
                              <td style="padding:6px 0;vertical-align:top;width:20px;">
                                <span style="font-size:11px;color:#C9A96E;font-weight:700;">✦</span>
                              </td>
                              <td style="padding:6px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.65;">${tip}</span>
                              </td>
                            </tr>`).join('')}
                          </table>
                        </td>
                      </tr>
                    </table>
                    ` : ''}

                    ${concernTipsList.length > 0 ? `
                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <!-- Concern-specific tips -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td>
                          <p style="margin:0 0 14px;font-size:11px;font-weight:600;color:#C9A96E;letter-spacing:0.1em;text-transform:uppercase;">
                            Special care notes
                          </p>
                          <table width="100%" cellpadding="0" cellspacing="0">
                            ${concernTipsList.map(tip => `
                            <tr>
                              <td style="padding:8px 0;border-bottom:1px solid #F5EDE0;vertical-align:top;">
                                <table width="100%" cellpadding="0" cellspacing="0">
                                  <tr>
                                    <td style="width:18px;vertical-align:top;padding-top:1px;">
                                      <span style="font-size:11px;color:#7C6B8A;">◆</span>
                                    </td>
                                    <td>
                                      <span style="font-size:13px;color:#4A3728;line-height:1.65;">${tip}</span>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>`).join('')}
                          </table>
                        </td>
                      </tr>
                    </table>
                    ` : ''}

                    <!-- Divider -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr><td style="height:1px;background:#F0E4CE;"></td></tr>
                    </table>

                    <!-- Universal tips -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="background:#FDF8F2;border:1px solid #F0E4CE;border-radius:14px;margin-bottom:28px;">
                      <tr>
                        <td style="padding:22px 24px;">
                          <p style="margin:0 0 12px;font-family:Georgia,serif;font-size:16px;color:#1C1714;">
                            The night before &amp; morning of
                          </p>
                          <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:11px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">Get at least 8 hours of sleep the night before — glowing skin starts with rest.</span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:11px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">Drink plenty of water throughout the day. Hydration truly shows.</span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:11px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;"><strong>Arrive with a clean, bare face</strong> — no makeup, no SPF. I'll take care of everything.</span>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:5px 0;vertical-align:top;width:18px;">
                                <span style="font-size:11px;color:#C9A96E;">✦</span>
                              </td>
                              <td style="padding:5px 0;">
                                <span style="font-size:13px;color:#4A3728;line-height:1.6;">Wear a button-down or zip-up top so you can change without disturbing your makeup.</span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- Sign-off -->
                    <p style="margin:0 0 4px;font-size:14px;color:#6B5B4E;line-height:1.7;">
                      See you on <strong style="color:#1C1714;">${eventDate}</strong>! 💕
                    </p>
                    <p style="margin:0;font-family:Georgia,serif;font-size:16px;color:#8B6E47;font-style:italic;">
                      ${muaName}
                    </p>

                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top:28px;">
              <p style="margin:0;font-size:11px;color:#A89080;">
                Sent via <span style="font-family:Georgia,serif;color:#C9A96E;">Glaze</span> · Your personalized beauty guide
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
