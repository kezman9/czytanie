import type { CatColor } from '../../types'

const coats: Record<CatColor, { fur: string; dark: string; belly: string }> = {
  ginger: { fur: '#e79a55', dark: '#c8743a', belly: '#fdeedb' },
  gray: { fur: '#9aaab4', dark: '#72848f', belly: '#eef2f4' },
  black: { fur: '#4d5563', dark: '#343b47', belly: '#c9ced8' },
  cream: { fur: '#f3dfbd', dark: '#d3b482', belly: '#fffaf0' },
}
export const catNames: Record<CatColor, string> = {
  ginger: 'Rudy kot', gray: 'Szary kot', black: 'Czarny kot', cream: 'Kremowy kot',
}

/** Przewodnik po aplikacji: kot z otwartą książką. */
export function Cat({ color, happy = false, className = 'size-32' }: { color: CatColor; happy?: boolean; className?: string }) {
  const { fur, dark, belly } = coats[color]
  const ink = '#26323a'
  return (
    <svg viewBox="0 0 200 200" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M150 168c34 4 40-28 24-44" fill="none" stroke={dark} strokeWidth="15" strokeLinecap="round" />
      <path d="M56 186c-8-50 8-84 44-84s52 34 44 84z" fill={fur} />
      <path d="M78 186c-4-34 4-58 22-58s26 24 22 58z" fill={belly} />
      <path d="M48 62L46 18l34 20zM152 62l2-44-34 20z" fill={fur} />
      <path d="M55 48l-1-17 15 9zM145 48l1-17-15 9z" fill="#f0a8a0" />
      <ellipse cx="100" cy="74" rx="57" ry="47" fill={fur} />
      <path d="M100 28v16M85 31l3 13M115 31l-3 13" stroke={dark} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="100" cy="92" rx="27" ry="20" fill={belly} />
      {happy ? (
        <path d="M66 74q9-12 18 0M116 74q9-12 18 0" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      ) : (
        <g fill={color === 'black' ? '#f7e08a' : ink}>
          <ellipse cx="75" cy="72" rx="7" ry="9" />
          <ellipse cx="125" cy="72" rx="7" ry="9" />
          <g fill={color === 'black' ? ink : '#fff'}>
            <circle cx="77" cy="69" r="2.800" />
            <circle cx="127" cy="69" r="2.800" />
          </g>
        </g>
      )}
      <path d="M94 84h12l-6 7z" fill="#d9766f" />
      <path d="M100 91q-7 11-15 4M100 91q7 11 15 4" fill="none" stroke={ink} strokeWidth="3.500" strokeLinecap="round" />
      <path d="M52 88l-24-5M52 97l-23 4M148 88l24-5M148 97l23 4" stroke={dark} strokeWidth="3" strokeLinecap="round" />
      <path d="M100 152c-14-9-34-10-50-5v37c16-5 36-4 50 5 14-9 34-10 50-5v-37c-16-5-36-4-50 5z" fill="#2f8475" />
      <path d="M100 156c-13-8-29-9-43-5v26c14-4 30-3 43 5 13-8 29-9 43-5v-26c-14-4-30-3-43 5z" fill="#fffdf6" />
      <path d="M100 156v26M66 160q12-2 24 3M66 168q12-2 24 3M134 160q-12-2-24 3M134 168q-12-2-24 3"
        fill="none" stroke="#9db5af" strokeWidth="2.500" strokeLinecap="round" />
      <ellipse cx="54" cy="166" rx="11" ry="9" fill={fur} />
      <ellipse cx="146" cy="166" rx="11" ry="9" fill={fur} />
    </svg>
  )
}
