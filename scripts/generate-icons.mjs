// Tworzy ikony PWA z jednego rysunku SVG: npm run icons
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const cat = `
  <path d="M48 66L44 16l38 22zM152 66l4-50-38 22z" fill="#e79a55"/>
  <path d="M56 50l-2-18 17 10zM144 50l2-18-17 10z" fill="#f0a8a0"/>
  <ellipse cx="100" cy="84" rx="62" ry="52" fill="#e79a55"/>
  <path d="M100 33v18M84 36l3 14M116 36l-3 14" stroke="#c8743a" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="100" cy="104" rx="29" ry="21" fill="#fdeedb"/>
  <ellipse cx="73" cy="82" rx="8" ry="10" fill="#26323a"/><ellipse cx="127" cy="82" rx="8" ry="10" fill="#26323a"/>
  <circle cx="76" cy="78" r="3" fill="#fff"/><circle cx="130" cy="78" r="3" fill="#fff"/>
  <path d="M93 95h14l-7 8z" fill="#d9766f"/>
  <path d="M100 103q-8 12-16 4M100 103q8 12 16 4" fill="none" stroke="#26323a" stroke-width="4" stroke-linecap="round"/>
  <path d="M100 142c-20-13-46-14-68-7v44c22-7 48-6 68 7 20-13 46-14 68-7v-44c-22-7-48-6-68 7z" fill="#fffdf6"/>
  <path d="M100 142v44M46 150q22-3 40 5M46 163q22-3 40 5M154 150q-22-3-40 5M154 163q-22-3-40 5" fill="none" stroke="#1f6f63" stroke-width="5" stroke-linecap="round"/>`

const icon = ({ scale, radius }) => {
  const offset = (200 - 200 * scale) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="${radius}" fill="#1f6f63"/><g transform="translate(${offset} ${offset}) scale(${scale})">${cat}</g></svg>`
}

const out = new URL('../public/icons/', import.meta.url)
await mkdir(out, { recursive: true })
const rounded = icon({ scale: 0.82, radius: 44 })
const full = icon({ scale: 0.64, radius: 0 }) // treść w bezpiecznym polu ikony „maskable”
const png = (svg, size, name) =>
  sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toFile(decodeURIComponent(new URL(name, out).pathname).replace(/^\/([A-Z]:)/, '$1'))

await writeFile(new URL('favicon.svg', out), rounded)
await Promise.all([
  png(rounded, 192, 'icon-192.png'),
  png(rounded, 512, 'icon-512.png'),
  png(full, 512, 'icon-maskable-512.png'),
  png(icon({ scale: 0.78, radius: 0 }), 180, 'apple-touch-icon.png'),
])
console.log('Ikony zapisane w public/icons')
