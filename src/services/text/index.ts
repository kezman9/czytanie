import type { LetterCase, Sentence } from '../../types'

const VOWELS = new Set([...'aąeęioóuy'])
export const DIGRAPHS = ['dz', 'dź', 'dż', 'ch', 'cz', 'rz', 'sz'] as const

export const isVowel = (unit: string) => VOWELS.has(unit.toLocaleLowerCase('pl'))

export const hasDigraph = (text: string) => {
  const lower = text.toLocaleLowerCase('pl')
  return DIGRAPHS.some((d) => lower.includes(d))
}

/**
 * Dzieli tekst na głoski do odsłuchu. Dwuznak jest jedną jednostką, podobnie jak
 * spółgłoska z „i” zmiękczającym przed samogłoską (ko-cia → k, o, ci, a).
 */
export function splitPhonemes(text: string): string[] {
  const units: string[] = []
  let i = 0
  while (i < text.length) {
    const pair = text.slice(i, i + 2).toLocaleLowerCase('pl')
    let length = (DIGRAPHS as readonly string[]).includes(pair) ? 2 : 1
    const next = text[i + length]
    const afterNext = text[i + length + 1]
    const softens =
      !isVowel(text[i]!) && next?.toLocaleLowerCase('pl') === 'i' && !!afterNext && isVowel(afterNext)
    if (softens) length += 1
    units.push(text.slice(i, i + length))
    i += length
  }
  return units
}

/** Liczba ośrodków sylabicznych; „au” i „eu” to jeden ośrodek (au-to). */
export function countNuclei(text: string): number {
  const units = splitPhonemes(text.toLocaleLowerCase('pl'))
  return units.filter((u, i) => isVowel(u) && !(u === 'u' && ['a', 'e'].includes(units[i - 1] ?? '')))
    .length
}

/** Sylaby muszą składać się na słowo i mieć po jednym ośrodku (wyjątek: „w”, „z”). */
export function areValidSyllables(word: string, syllables: readonly string[]): boolean {
  if (syllables.length === 0 || syllables.join('') !== word) return false
  if (syllables.length === 1 && ['w', 'z'].includes(word.toLocaleLowerCase('pl'))) return true
  return syllables.every((s) => countNuclei(s) === 1)
}

export function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase('pl') + text.slice(1)
}

export function formatText(text: string, letterCase: LetterCase): string {
  if (letterCase === 'upper') return text.toLocaleUpperCase('pl')
  if (letterCase === 'lower') return text.toLocaleLowerCase('pl')
  return text
}

/** Składa słowa w zdanie: wielka litera na początku i kropka na końcu. */
export function sentenceText(words: readonly string[]): string {
  return `${capitalize(words.join(' '))}.`
}

export const sentenceWords = (sentence: Sentence) => sentence.words.map((w) => w.text)

/** Klucz brzmienia: teksty brzmiące tak samo (rz/ż, ch/h, ó/u) mają ten sam klucz. */
export function soundKey(text: string): string {
  return text
    .toLocaleLowerCase('pl')
    .replaceAll('rz', 'ż')
    .replaceAll('ch', 'h')
    .replaceAll('ó', 'u')
}
