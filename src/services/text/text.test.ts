import { describe, expect, it } from 'vitest'
import {
  areValidSyllables, countNuclei, formatText, hasDigraph, sentenceText, soundKey, splitPhonemes,
} from '.'

describe('splitPhonemes', () => {
  it.each([
    ['mama', ['m', 'a', 'm', 'a']],
    ['szal', ['sz', 'a', 'l']],
    ['babcia', ['b', 'a', 'b', 'ci', 'a']],
    ['dziadek', ['dzi', 'a', 'd', 'e', 'k']],
    ['kiwi', ['k', 'i', 'w', 'i']],
    ['dźwig', ['dź', 'w', 'i', 'g']],
    ['CHLEB', ['CH', 'L', 'E', 'B']],
  ])('%s', (word, expected) => expect(splitPhonemes(word)).toEqual(expected))

  it('niczego nie gubi', () => expect(splitPhonemes('pszczoła').join('')).toBe('pszczoła'))
})

describe('sylaby', () => {
  it('liczy ośrodki', () => {
    expect(countNuclei('pies')).toBe(1)
    expect(countNuclei('auto')).toBe(2)
    expect(countNuclei('koala')).toBe(3)
  })
  it.each([
    ['mama', ['ma', 'ma'], true],
    ['auto', ['au', 'to'], true],
    ['w', ['w'], true],
    ['mama', ['mam', 'a'], true],
    ['mama', ['ma', 'm', 'a'], false],
    ['mama', ['mama'], false],
    ['mama', ['ma', 'ta'], false],
    ['mama', [], false],
  ])('%s %j → %s', (word, syllables, ok) => expect(areValidSyllables(word, syllables)).toBe(ok))
})

describe('pisownia', () => {
  it('zmienia wielkość liter z polskimi znakami', () => {
    expect(formatText('żółw', 'upper')).toBe('ŻÓŁW')
    expect(formatText('Ala', 'lower')).toBe('ala')
    expect(formatText('Ala', 'natural')).toBe('Ala')
  })
  it('składa zdanie', () => {
    expect(sentenceText(['to', 'jest', 'las'])).toBe('To jest las.')
    expect(sentenceText(['Ala', 'ma', 'kota'])).toBe('Ala ma kota.')
  })
  it('wykrywa dwuznaki i jednakowe brzmienie', () => {
    expect(hasDigraph('Szalik')).toBe(true)
    expect(hasDigraph('kot')).toBe(false)
    expect(soundKey('morze')).toBe(soundKey('może'))
    expect(soundKey('ó')).toBe(soundKey('u'))
  })
})
