import type { Letter, SyllableItem, Tier } from '../types'

const VOWELS = 'aąeęioóuy'

const LETTERS_BY_TIER: Record<Tier, string> = {
  1: 'a o e i u y m l t k p s d b',
  2: 'w z n r j g f c ł h ą ę ó ś ć ń ź ż',
  3: 'sz cz rz ch dz dź dż',
}

const TIERS: readonly Tier[] = [1, 2, 3]

export const letters: readonly Letter[] = TIERS.flatMap((tier) =>
  LETTERS_BY_TIER[tier].split(' ').map((text) => ({
    id: `letter-${text}`,
    text,
    isVowel: VOWELS.includes(text),
    tier,
  })),
)

/**
 * Spółgłoska: samogłoski, z którymi tworzy naturalną polską sylabę.
 * Celowo bez „si, ci, zi, ni”, bo „i” zmienia tam brzmienie spółgłoski.
 */
const JOINS: Record<Tier, Record<string, string>> = {
  1: { m: 'aoeuyi', l: 'aoeui', t: 'aoeuy', k: 'aoeui', p: 'aoeuyi', s: 'aoeuy', d: 'aoeuy', b: 'aoeuyi' },
  2: {
    w: 'aoeuyi', z: 'aoeuy', n: 'aoeuy', r: 'aoeuy', j: 'aoeu',
    g: 'aoeui', f: 'aoeui', c: 'aoeuy', ł: 'aoeuy', h: 'aoeu',
  },
  3: { sz: 'aoeuy', cz: 'aoeuy', rz: 'aoeuy', ch: 'aoeuy', dz: 'aoeuy' },
}

export const syllables: readonly SyllableItem[] = TIERS.flatMap((tier) =>
  Object.entries(JOINS[tier]).flatMap(([consonant, vowels]) =>
    [...vowels].map((vowel) => ({
      id: `syllable-${consonant}${vowel}`,
      text: consonant + vowel,
      parts: [consonant, vowel] as const,
      tier,
    })),
  ),
)
