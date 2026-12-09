// Generates public/og.png (1200x630) and public/apple-touch-icon.png from SVG.
// Usage: node scripts/generate-assets.mjs
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const S_PATH =
  'M17.25 6.1C15.9 4.6 14.1 3.75 12 3.75c-3 0-5.25 1.75-5.25 4.1 0 2.55 2.35 3.35 5.25 4.05 2.9.7 5.25 1.55 5.25 4.2 0 2.4-2.25 4.15-5.25 4.15-2.2 0-4.1-.85-5.45-2.35'

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#070707"/><stop offset="1" stop-color="#070A12"/>
    </linearGradient>
    <radialGradient id="halo" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#00C8F0" stop-opacity=".55"/><stop offset="1" stop-color="#00C8F0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="name" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#2DE2FF"/><stop offset=".42" stop-color="#00C8F0"/><stop offset=".43" stop-color="#FF2D55"/><stop offset="1" stop-color="#FF4D6D"/>
    </linearGradient>
    <linearGradient id="s" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
      <stop stop-color="#2DE2FF"/><stop offset=".5" stop-color="#3B82F6"/><stop offset="1" stop-color="#FF2D55"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="980" cy="160" r="360" fill="url(#halo)"/>
  <circle cx="120" cy="600" r="300" fill="url(#halo)" opacity=".6"/>
  <g fill="#D2C8FF">
    <circle cx="200" cy="90" r="1.6" opacity=".7"/><circle cx="640" cy="70" r="1.2" opacity=".6"/>
    <circle cx="1080" cy="520" r="1.8" opacity=".7"/><circle cx="760" cy="560" r="1.2" opacity=".5"/>
    <circle cx="420" cy="540" r="1.4" opacity=".6"/><circle cx="1120" cy="300" r="1.2" opacity=".6"/>
  </g>
  <g transform="translate(92 92) scale(3.2)">
    <path d="${S_PATH}" fill="none" stroke="url(#s)" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <text x="96" y="300" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="44" font-weight="700" fill="#FFFFFF">Hi, I'm</text>
  <text x="92" y="385" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="92" font-weight="800" fill="url(#name)">Salma Sebbar.</text>
  <rect x="96" y="420" rx="26" ry="26" width="430" height="52" fill="#00C8F0" fill-opacity=".14" stroke="#2DE2FF" stroke-opacity=".5"/>
  <text x="124" y="455" font-family="Consolas, monospace" font-size="24" fill="#67E8F9">&lt;/&gt;</text>
  <text x="180" y="455" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#A5F3FC">Backend &amp; AI Engineer</text>
  <text x="96" y="540" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24" fill="#CBD5E1">Secure backends · RAG · LLM integration · Multi-tenant data isolation</text>
</svg>`

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og.png')

const favicon = await readFile('public/favicon.svg')
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png')

console.log('✓ public/og.png and public/apple-touch-icon.png generated')
