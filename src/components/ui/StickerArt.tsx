import type { ReactNode } from 'react'

const art: Record<string, { bg: string; draw: ReactNode }> = {
  paw: { bg: '#f8d9c4', draw: <g fill="#a85c3a"><ellipse cx="50" cy="61" rx="17" ry="14" /><circle cx="28" cy="45" r="7.500" /><circle cx="42" cy="33" r="7.500" /><circle cx="59" cy="33" r="7.500" /><circle cx="73" cy="45" r="7.500" /></g> },
  yarn: { bg: '#d7e6f5', draw: <><circle cx="50" cy="49" r="23" fill="#4f82b8" /><path d="M31 41q20-9 38 0M28 52q22-10 44 0M33 64q17-9 34 0M42 28q-8 21 3 43M58 28q8 21-3 43M66 66q14 10 18 0" fill="none" stroke="#dcebfa" strokeWidth="3" strokeLinecap="round" /></> },
  fish: { bg: '#d3ece6', draw: <><path d="M20 50q24-28 46 0q-22 28-46 0z" fill="#e58d5a" /><path d="M62 50l19-15v30z" fill="#cf6f3e" /><circle cx="35" cy="46" r="3.500" fill="#26323a" /><path d="M46 39q7 11 0 22" fill="none" stroke="#fbe3d1" strokeWidth="3" /></> },
  milk: { bg: '#f6e3ea', draw: <><ellipse cx="50" cy="45" rx="29" ry="9" fill="#fff" stroke="#b45f7a" strokeWidth="4" /><path d="M21 47q4 26 29 26t29-26q-7 8-29 8t-29-8z" fill="#c9708c" /></> },
  leaf: { bg: '#e2edcb', draw: <><path d="M27 72q-6-45 48-47q2 52-48 47z" fill="#6f9a3d" /><path d="M23 78q18-22 36-36M43 58V44M50 52h13" fill="none" stroke="#e9f3d5" strokeWidth="3.500" strokeLinecap="round" /></> },
  book: { bg: '#f7e6c0', draw: <><path d="M50 35q-14-8-29-4v36q15-4 29 4q14-8 29-4V31q-15-4-29 4z" fill="#fffdf6" stroke="#2f8475" strokeWidth="4" strokeLinejoin="round" /><path d="M50 35v36M29 42q7-1 13 2M29 51q7-1 13 2M71 42q-7-1-13 2M71 51q-7-1-13 2" fill="none" stroke="#2f8475" strokeWidth="3" strokeLinecap="round" /></> },
  mushroom: { bg: '#dfeadd', draw: <><path d="M42 50h16l4 26H38z" fill="#fbf1dd" /><path d="M20 54q3-31 30-31t30 31z" fill="#c9503f" /><g fill="#fff"><circle cx="38" cy="42" r="5" /><circle cx="55" cy="34" r="4.500" /><circle cx="65" cy="46" r="4" /></g></> },
  umbrella: { bg: '#dbe4f3', draw: <><path d="M50 47v24q0 8 8 8t8-7" fill="none" stroke="#5a4a3d" strokeWidth="4" strokeLinecap="round" /><path d="M19 51q3-29 31-29t31 29q-8-7-15 0q-8-7-16 0q-8-7-16 0q-7-7-15 0z" fill="#7a5fa5" /></> },
  moon: { bg: '#33476a', draw: <><path d="M60 22a29 29 0 100 56a34 34 0 010-56z" fill="#f7d774" /><g fill="#fff"><circle cx="68" cy="40" r="2.500" /><circle cx="76" cy="56" r="2" /><circle cx="64" cy="62" r="1.800" /></g></> },
  balloon: { bg: '#d8eff5', draw: <><path d="M50 68q-7 7 0 16" fill="none" stroke="#5a6a70" strokeWidth="2.500" strokeLinecap="round" /><ellipse cx="50" cy="42" rx="20" ry="24" fill="#de6b63" /><path d="M46 71h8l-4-6z" fill="#b94d47" /><path d="M39 34q3-8 9-9" fill="none" stroke="#fbd9d5" strokeWidth="4" strokeLinecap="round" /></> },
  house: { bg: '#e4efd6', draw: <><path d="M28 48h44v28H28z" fill="#fff6e3" /><path d="M20 50l30-27 30 27z" fill="#b8573f" /><path d="M44 58h13v18H44z" fill="#2f8475" /><path d="M33 55h7v7h-7zM61 55h7v7h-7z" fill="#8fbfd6" /></> },
  crown: { bg: '#e8dcf2', draw: <><path d="M23 68l-4-34 17 13 14-22 14 22 17-13-4 34z" fill="#efb530" stroke="#b97f12" strokeWidth="3" strokeLinejoin="round" /><circle cx="50" cy="57" r="5" fill="#c9503f" /></> },
}

export function StickerArt({ id, className = 'size-28' }: { id: string; className?: string }) {
  const { bg, draw } = art[id] ?? art.paw!
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#fff" />
      <circle cx="50" cy="50" r="43" fill={bg} />
      {draw}
    </svg>
  )
}
