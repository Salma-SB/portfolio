// Converts PNG/JPG images in public/hero*, public/logos and public/projects to WebP.
// Usage: npm run images  — then point the paths in src/data/portfolio.ts to the .webp files.
import { readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const targets = ['public', 'public/logos', 'public/projects']
const skip = new Set(['og.png', 'apple-touch-icon.png'])
const MAX_WIDTH = 1600

for (const dir of targets) {
  let files
  try {
    files = await readdir(dir)
  } catch {
    continue
  }
  for (const file of files) {
    if (!/\.(png|jpe?g)$/i.test(file) || skip.has(file)) continue
    const input = path.join(dir, file)
    const output = input.replace(/\.(png|jpe?g)$/i, '.webp')
    const info = await sharp(input)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(output)
    console.log(`✓ ${input} → ${output} (${Math.round(info.size / 1024)} KB)`)
  }
}
