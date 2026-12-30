import type { ReactNode } from 'react'
import type { CatColor } from '../../types'

const INK = '#26323a'

interface Look {
  name: string
  fur: string
  dark: string
  belly: string
  /** Kolor tęczówki; bez niego oczy są ciemne z białym błyskiem. */
  eyes?: string
  /** Obrys dla bardzo jasnej sierści. */
  outline?: boolean
  pattern?: 'stripes' | 'mask' | 'tuxedo' | 'patches' | 'spots'
  extra?: ReactNode
}

const bow = <g fill="#d9476a"><path d="M150 34l-24-15v30zM150 34l24-15v30z" /><circle cx="150" cy="34" r="7" fill="#a92f4e" /></g>
const glasses = (
  <g fill="#fff" fillOpacity="0.3" stroke="#2c4d8f" strokeWidth="5">
    <circle cx="75" cy="72" r="18" /><circle cx="125" cy="72" r="18" /><path d="M93 70q7-6 14 0" fill="none" />
  </g>
)
const scarf = (
  <g fill="#c9403f"><path d="M56 112q44 22 88 0v17q-44 21-88 0z" /><path d="M124 124l22-7 8 32-19 5z" />
    <path d="M76 122l3 14M98 126v14M119 123l-2 13" stroke="#fbe3d1" strokeWidth="5" /></g>
)
const crown = (
  <g><path d="M70 36l-7-32 21 14 16-18 16 18 21-14-7 32z" fill="#efb530" stroke="#b97f12" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="100" cy="25" r="5" fill="#c9403f" /></g>
)
const flower = (
  <g><g fill="#fff" stroke="#c98aa8" strokeWidth="2">
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="146" cy="25" rx="8" ry="11" transform={`rotate(${a} 146 37)`} />)}
  </g><circle cx="146" cy="37" r="7" fill="#efb530" /></g>
)
const cap = (
  <g><path d="M57 42q4-40 43-40t43 40z" fill="#2f6fb3" /><path d="M54 38h92q22 2 28 13-32-5-120-2z" fill="#1f4f86" />
    <circle cx="100" cy="4" r="5" fill="#1f4f86" /></g>
)

const looks: Record<CatColor, Look> = {
  ginger: { name: 'Rudy kot', fur: '#e79a55', dark: '#c8743a', belly: '#fdeedb', pattern: 'stripes' },
  gray: { name: 'Szary kot', fur: '#9aaab4', dark: '#72848f', belly: '#eef2f4', pattern: 'stripes' },
  black: { name: 'Czarny kot', fur: '#4d5563', dark: '#343b47', belly: '#c9ced8', eyes: '#f7e08a', pattern: 'stripes' },
  cream: { name: 'Kremowy kot', fur: '#f3dfbd', dark: '#d3b482', belly: '#fffaf0', pattern: 'stripes' },
  white: { name: 'Biały kot', fur: '#fdfdfb', dark: '#a9b7bd', belly: '#eef2f3', eyes: '#6fb4e6', outline: true },
  siamese: { name: 'Kot syjamski', fur: '#f0e2cb', dark: '#6b4a3a', belly: '#fbf4e6', eyes: '#7cc0ee', pattern: 'mask' },
  tuxedo: { name: 'Czarno-biały kot', fur: '#3d4450', dark: '#262c36', belly: '#ffffff', eyes: '#a9dc86', pattern: 'tuxedo' },
  calico: { name: 'Kot w łaty', fur: '#fff6e8', dark: '#c08a55', belly: '#ffffff', outline: true, pattern: 'patches' },
  chocolate: { name: 'Brązowy kot', fur: '#8a5a3f', dark: '#653e29', belly: '#ead2bd', eyes: '#c4e38d' },
  spotted: { name: 'Kot w cętki', fur: '#e6bd6a', dark: '#8a5a24', belly: '#fff3d6', pattern: 'spots' },
  blue: { name: 'Niebieski kot', fur: '#7fb2e0', dark: '#4b82b8', belly: '#e6f2fc', pattern: 'stripes' },
  pink: { name: 'Różowy kot', fur: '#f0a3bd', dark: '#cf6f90', belly: '#fff0f5', pattern: 'spots' },
  mint: { name: 'Miętowy kot', fur: '#83cdb2', dark: '#4b9c80', belly: '#ebfaf3', pattern: 'stripes' },
  lavender: { name: 'Fioletowy kot', fur: '#b39ddb', dark: '#8467b5', belly: '#f4eefd', pattern: 'patches' },
  bow: { name: 'Kot z kokardką', fur: '#fdfdfb', dark: '#a9b7bd', belly: '#eef2f3', outline: true, extra: bow },
  glasses: { name: 'Kot w okularach', fur: '#c79a6b', dark: '#95693f', belly: '#fbeedd', pattern: 'stripes', extra: glasses },
  scarf: { name: 'Kot w szaliku', fur: '#aab6bd', dark: '#7c8b94', belly: '#f1f4f6', extra: scarf },
  crown: { name: 'Kot w koronie', fur: '#e79a55', dark: '#c8743a', belly: '#fdeedb', extra: crown },
  flower: { name: 'Kot z kwiatkiem', fur: '#5a6272', dark: '#3b4250', belly: '#d5d9e2', eyes: '#f7e08a', extra: flower },
  cap: { name: 'Kot w czapce', fur: '#f3dfbd', dark: '#d3b482', belly: '#fffaf0', extra: cap },
}

export const catNames = Object.fromEntries(
  Object.entries(looks).map(([id, look]) => [id, look.name]),
) as Record<CatColor, string>

function Pattern({ look: { pattern, dark } }: { look: Look }) {
  switch (pattern) {
    case 'stripes':
      return <path d="M100 28v16M85 31l3 13M115 31l-3 13" stroke={dark} strokeWidth="6" strokeLinecap="round" />
    case 'mask':
      return <ellipse cx="100" cy="84" rx="42" ry="32" fill={dark} />
    case 'tuxedo':
      return <path d="M100 38q9 24 24 44-6 28-24 30-18-2-24-30 15-20 24-44z" fill="#fff" />
    case 'patches':
      return <g><path d="M104 28q42 0 52 38-8 24-32 22-24-20-20-60z" fill={dark} /><path d="M45 84q14-6 22 8 0 14-10 16-12-10-12-24z" fill={dark} opacity="0.6" /></g>
    case 'spots':
      return <g fill={dark}><circle cx="100" cy="37" r="6" /><circle cx="82" cy="45" r="5" /><circle cx="118" cy="45" r="5" /><circle cx="54" cy="80" r="5" /><circle cx="146" cy="80" r="5" /><circle cx="60" cy="96" r="4" /><circle cx="140" cy="96" r="4" /></g>
    default:
      return null
  }
}

/** Przewodnik po aplikacji: kot z otwartą książką. */
export function Cat({ color, happy = false, className = 'size-32' }: { color: CatColor; happy?: boolean; className?: string }) {
  const look = looks[color]
  const { fur, dark, belly, eyes, outline, extra } = look
  const masked = look.pattern === 'mask'
  const earInside = masked ? dark : '#f0a8a0'
  const smile = happy && masked ? '#fbf4e6' : INK
  return (
    <svg viewBox="0 0 200 200" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M150 168c34 4 40-28 24-44" fill="none" stroke={dark} strokeWidth="15" strokeLinecap="round" />
      <g fill={fur} stroke={outline ? dark : undefined} strokeWidth={outline ? 3 : undefined}>
        <path d="M56 186c-8-50 8-84 44-84s52 34 44 84z" />
        <path d="M48 62L46 18l34 20zM152 62l2-44-34 20z" />
      </g>
      <path d="M78 186c-4-34 4-58 22-58s26 24 22 58z" fill={belly} />
      <path d="M55 48l-1-17 15 9zM145 48l1-17-15 9z" fill={earInside} />
      <ellipse cx="100" cy="74" rx="57" ry="47" fill={fur} stroke={outline ? dark : undefined} strokeWidth={outline ? 3 : undefined} />
      <Pattern look={look} />
      <ellipse cx="100" cy="92" rx="27" ry="20" fill={belly} />
      {happy ? (
        <path d="M66 74q9-12 18 0M116 74q9-12 18 0" fill="none" stroke={smile} strokeWidth="5" strokeLinecap="round" />
      ) : (
        <g fill={eyes ?? INK}>
          <ellipse cx="75" cy="72" rx="7.500" ry="9" />
          <ellipse cx="125" cy="72" rx="7.500" ry="9" />
          {eyes ? (
            <g fill={INK}><ellipse cx="75" cy="72" rx="3.500" ry="6" /><ellipse cx="125" cy="72" rx="3.500" ry="6" /></g>
          ) : (
            <g fill="#fff"><circle cx="77" cy="69" r="2.800" /><circle cx="127" cy="69" r="2.800" /></g>
          )}
        </g>
      )}
      <path d="M94 84h12l-6 7z" fill="#d9766f" />
      <path d="M100 91q-7 11-15 4M100 91q7 11 15 4" fill="none" stroke={INK} strokeWidth="3.500" strokeLinecap="round" />
      <path d="M52 88l-24-5M52 97l-23 4M148 88l24-5M148 97l23 4" stroke={dark} strokeWidth="3" strokeLinecap="round" />
      {extra}
      <path d="M100 152c-14-9-34-10-50-5v37c16-5 36-4 50 5 14-9 34-10 50-5v-37c-16-5-36-4-50 5z" fill="#2f8475" />
      <path d="M100 156c-13-8-29-9-43-5v26c14-4 30-3 43 5 13-8 29-9 43-5v-26c-14-4-30-3-43 5z" fill="#fffdf6" />
      <path d="M100 156v26M66 160q12-2 24 3M66 168q12-2 24 3M134 160q-12-2-24 3M134 168q-12-2-24 3"
        fill="none" stroke="#9db5af" strokeWidth="2.500" strokeLinecap="round" />
      <g fill={fur} stroke={outline ? dark : undefined} strokeWidth={outline ? 3 : undefined}>
        <ellipse cx="54" cy="166" rx="11" ry="9" />
        <ellipse cx="146" cy="166" rx="11" ry="9" />
      </g>
    </svg>
  )
}
