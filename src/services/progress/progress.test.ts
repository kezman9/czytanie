import { describe, expect, it } from 'vitest'
import type { ActivityStep, Progress, Sticker } from '../../types'
import { clearDifficulty, completeRound, hardestItems, recommendStep, recordDifficulty, totalStars } from '.'

const empty: Progress = { stars: {}, stickers: [], difficulty: {} }
const join: ActivityStep = { activity: 'join', tier: 1 }
const build: ActivityStep = { activity: 'build', tier: 1 }
const stickers: Sticker[] = [{ id: 'paw', title: '', stars: 1 }, { id: 'yarn', title: '', stars: 2 }]

describe('gwiazdki i naklejki', () => {
  it('przyznaje naklejkę raz, po osiągnięciu progu', () => {
    const first = completeRound(empty, join, stickers)
    expect(first.newStickers.map((s) => s.id)).toEqual(['paw'])
    const second = completeRound(first.progress, build, stickers)
    expect(second.newStickers.map((s) => s.id)).toEqual(['yarn'])
    expect(totalStars(second.progress)).toBe(2)
    expect(completeRound(second.progress, join, stickers).newStickers).toEqual([])
    expect(empty.stars).toEqual({})
  })
})

describe('recommendStep', () => {
  it('prowadzi po ścieżce, a na końcu wskazuje najrzadziej ćwiczone', () => {
    const path = [join, build]
    expect(recommendStep(empty, path)).toBe(join)
    expect(recommendStep({ ...empty, stars: { 'join-1': 2 } }, path)).toBe(build)
    expect(recommendStep({ ...empty, stars: { 'join-1': 5, 'build-1': 3 } }, path)).toBe(build)
    expect(recommendStep(empty, [])).toBeNull()
  })
})

describe('trudne elementy', () => {
  it('sumuje, scala wielkość liter i waży pomyłki wyżej niż odsłuchy', () => {
    let p = recordDifficulty(empty, 'listen', 'syllable', 'MA')
    p = recordDifficulty(p, 'listen', 'syllable', 'ma')
    p = recordDifficulty(p, 'listen', 'syllable', 'ma')
    p = recordDifficulty(p, 'mistake', 'syllable', 'rze')
    p = recordDifficulty(p, 'mistake', 'syllable', 'rze')
    p = recordDifficulty(p, 'listen', 'word', 'ma')
    expect(hardestItems(p).map((e) => [e.kind, e.text, e.listens, e.mistakes])).toEqual([
      ['syllable', 'rze', 0, 2], ['syllable', 'ma', 3, 0], ['word', 'ma', 1, 0],
    ])
    expect(hardestItems(p, 1)).toHaveLength(1)
    expect(clearDifficulty({ ...p, stars: { a: 1 } })).toEqual({ stars: { a: 1 }, stickers: [], difficulty: {} })
  })
})
