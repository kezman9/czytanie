import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { activities, letters, phonemePronunciation, recommendedPath, recordings, sentences, stickers, syllables, words } from '.'
import { areValidSyllables, hasDigraph, isVowel, splitPhonemes } from '../services/text'

const unique = (list: readonly string[]) => expect(list.filter((x, i) => list.indexOf(x) !== i)).toEqual([])
const failing = <T,>(list: readonly T[], ok: (x: T) => boolean) => list.filter((x) => !ok(x))

describe('słownik', () => {
  it('ma co najmniej 150 słów i po 40 na poziom', () => {
    expect(words.length).toBeGreaterThanOrEqual(150)
    for (const level of [1, 2, 3]) expect(words.filter((w) => w.level === level).length).toBeGreaterThanOrEqual(40)
  })
  it('ma unikalne id i obrazki', () => {
    unique(words.map((w) => w.id))
    unique(words.map((w) => w.hintEmojiOrSvg))
  })
  it('ma poprawne sylaby', () => expect(failing(words, (w) => areValidSyllables(w.word, w.syllables))).toEqual([]))
  it('ma zgodne oznaczenia dwuznaków', () =>
    expect(failing(words, (w) => hasDigraph(w.word) === w.hasDigraphs && w.hasDigraphs === (w.category === 'dwuznaki'))).toEqual([]))
  it('na poziomie 1 ma tylko sylaby otwarte (dopuszcza „au”)', () =>
    expect(failing(words.filter((w) => w.level === 1), (w) => w.syllables.every((x) => isVowel(x.at(-1)!)))).toEqual([]))
})

describe('zdania', () => {
  it('jest ich co najmniej 50, po 3–5 słów', () => {
    expect(sentences.length).toBeGreaterThanOrEqual(50)
    expect(failing(sentences, (s) => s.words.length >= 3 && s.words.length <= 5)).toEqual([])
    unique(sentences.map((s) => s.id))
  })
  it('mają poprawne sylaby', () =>
    expect(failing(sentences.flatMap((s) => s.words), (w) => areValidSyllables(w.text, w.syllables))).toEqual([]))
  it('mają zgodne oznaczenia dwuznaków', () =>
    expect(failing(sentences, (s) => s.words.some((w) => hasDigraph(w.text)) === s.hasDigraphs)).toEqual([]))
  it('inne szyki używają dokładnie tych samych słów', () =>
    expect(
      sentences.flatMap((s) => {
        const base = s.words.map((w) => w.text).sort().join(' ')
        return s.alternativeOrders.filter((o) => [...o].sort().join(' ') !== base)
      }),
    ).toEqual([]))
})

describe('pozostałe dane', () => {
  it('sylaby składają się z części i są unikalne', () => {
    unique(syllables.map((s) => s.id))
    expect(failing(syllables, (s) => s.parts.join('') === s.text && areValidSyllables(s.text, [s.text]))).toEqual([])
  })
  it('każda spółgłoska ma wymowę', () =>
    expect(failing(letters, (l) => l.isVowel || l.text in phonemePronunciation)).toEqual([]))
  it('dwuznaki są jedną głoską', () => expect(failing(letters, (l) => splitPhonemes(l.text).length === 1)).toEqual([]))
  it('ścieżka wskazuje istniejące stopnie bez powtórzeń', () => {
    unique(recommendedPath.map((p) => `${p.activity}-${p.tier}`))
    expect(failing(recommendedPath, (p) => !!activities.find((a) => a.id === p.activity)?.tiers.some((t) => t.tier === p.tier))).toEqual([])
  })
  it('naklejki mają rosnące progi', () => {
    unique(stickers.map((s) => s.id))
    expect(stickers.map((s) => s.stars)).toEqual(stickers.map((s) => s.stars).sort((a, b) => a - b))
  })
  it('pliki nagrań istnieją', () =>
    expect(failing(Object.values(recordings), (f) => existsSync(`public/${f}`))).toEqual([]))
})
