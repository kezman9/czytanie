/**
 * Tekst, który synteza czyta najbliżej prawdziwej głoski.
 * Bez tego „b” brzmi jak „be”, a „sz” bywa literowane. To przybliżenie;
 * najlepszą wymowę dają nagrania (recordings.ts).
 */
export const phonemePronunciation: Readonly<Record<string, string>> = {
  b: 'by', c: 'cy', ć: 'ci', d: 'dy', f: 'fy', g: 'gy', h: 'hy', j: 'jy', k: 'ky', l: 'ly',
  ł: 'ły', m: 'my', n: 'ny', ń: 'ni', p: 'py', r: 'ry', s: 'sy', ś: 'si', t: 'ty', w: 'wy',
  z: 'zy', ź: 'zi', ż: 'ży', ó: 'u',
  sz: 'szy', cz: 'czy', rz: 'ży', ch: 'hy', dz: 'dzy', dź: 'dzi', dż: 'dży',
}
