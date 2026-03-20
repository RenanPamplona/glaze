import { NextResponse } from 'next/server'

// Placeholder OG image — returns a redirect to a static SVG-based image
// In production, replace with @vercel/og ImageResponse for dynamic generation.
export async function GET() {
  const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#C9A96E"/>
      <stop offset="100%" style="stop-color:#E8A8B8"/>
    </linearGradient>
    <linearGradient id="card" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(255,255,255,0.15)"/>
      <stop offset="100%" style="stop-color:rgba(255,255,255,0.05)"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>

  <!-- Decorative circles -->
  <circle cx="1050" cy="80" r="200" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
  <circle cx="1050" cy="80" r="150" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>
  <circle cx="150" cy="550" r="180" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>

  <!-- Logo area -->
  <text x="100" y="280" font-family="Georgia, serif" font-size="96" font-weight="300" fill="white" letter-spacing="-2">Glaze</text>

  <!-- Tagline -->
  <text x="100" y="340" font-family="system-ui, sans-serif" font-size="28" fill="rgba(255,255,255,0.85)" letter-spacing="0.5">From trial to wedding day, all in one place.</text>

  <!-- Features -->
  <text x="100" y="420" font-family="system-ui, sans-serif" font-size="20" fill="rgba(255,255,255,0.70)">• Client cards  • Look boards  • Digital contracts  • Day-of dashboard</text>

  <!-- URL -->
  <text x="100" y="560" font-family="system-ui, sans-serif" font-size="22" fill="rgba(255,255,255,0.60)">getglaze.app</text>
</svg>`

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
