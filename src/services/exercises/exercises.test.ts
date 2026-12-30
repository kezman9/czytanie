import { describe, expect, it } from 'vitest'
import type { ActivityStep, BuildState, BuildTask } from '../../types'
import { activities, letters, sentences, syllables, words } from '../../data'
import { soundKey } from '../text'
import { createRound, expectedText, hintPieceId, initialBuildState, isComplete, placePiece, ROUND_SIZE } from '.'

const content = { letters, syllables, words, sentences }
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}
const task = (pieces: string[], orders: string[][]): BuildTask => ({
  kind: 'build', id: 't', activity: 'scramble', unit: 'word', emoji: '',
  pieces: pieces.map((text, i) => ({ id: `${i}`, text })), acceptedOrders: orders,
  answer: { kind: 'sentence', text: '' },
})
const play = (t: BuildTask, moves: [string, number?][]) => {
  let state: BuildState = initialBuildState(t)
  const results = moves.map(([id, slot]) => {
    const step = placePiece(t, state, id, slot)
    state = step.state
    return step.result
  })
  return { state, results }
}

describe('układanie', () => {
  const cat = task(['kota', 'ma', 'Ala'], [['Ala', 'ma', 'kota'], ['kota', 'ma', 'Ala']])

  it('przyjmuje podstawowy i inny sensowny szyk', () => {
    expect(isComplete(play(cat, [['2'], ['1'], ['0']]).state)).toBe(true)
    expect(isComplete(play(cat, [['0'], ['1'], ['2']]).state)).toBe(true)
  })
  it('odrzuca bezsensowny szyk i nie miesza dwóch poprawnych', () => {
    expect(play(cat, [['1']]).results).toEqual(['wrong'])
    const mixed = task(['a', 'b', 'c'], [['a', 'b', 'c'], ['b', 'a', 'c'], ['c', 'b', 'a']])
    expect(play(mixed, [['0', 0], ['2', 1]]).results).toEqual(['placed', 'wrong'])
  })
  it('pozwala upuścić w dowolne miejsce i zamieniać takie same sylaby', () => {
    const mama = task(['ma', 'ma'], [['ma', 'ma']])
    expect(play(mama, [['1', 1], ['0', 0]]).results).toEqual(['placed', 'placed'])
  })
  it('ignoruje zajęte miejsce, użyty i nieznany element', () => {
    expect(play(cat, [['2'], ['2'], ['1', 0], ['x']]).results).toEqual(['placed', 'ignored', 'ignored', 'ignored'])
  })
  it('podpowiada po dwóch pomyłkach, a po sukcesie przestaje', () => {
    expect(hintPieceId(cat, play(cat, [['1']]).state)).toBeNull()
    const stuck = play(cat, [['1'], ['1']]).state
    expect(hintPieceId(cat, stuck)).toBe('2')
    expect(expectedText(cat, stuck)).toBe('Ala')
    expect(hintPieceId(cat, placePiece(cat, stuck, '2').state)).toBeNull()
  })
})

const steps: ActivityStep[] = activities.flatMap((a) => a.tiers.map(({ tier }) => ({ activity: a.id, tier })))

describe.each(steps)('runda $activity-$tier', (step) => {
  const rounds = Array.from({ length: 40 }, (_, i) => createRound(step, content, seeded(i + 1)))

  it('ma 5 różnych, rozwiązywalnych zadań', () => {
    for (const round of rounds) {
      expect(new Set(round.map((t) => t.id)).size).toBe(ROUND_SIZE)
      for (const t of round) {
        if (t.kind === 'choice') {
          expect(t.options.filter((o) => o.id === t.answerId)).toHaveLength(1)
          expect(t.options.length).toBeGreaterThanOrEqual(3)
          expect(new Set(t.options.map((o) => soundKey(o.text))).size).toBe(t.options.length)
        }
        if (t.kind === 'build') {
          let state = initialBuildState(t)
          const texts = t.pieces.map((p) => p.text)
          if (new Set(texts).size > 1) expect(t.acceptedOrders).not.toContainEqual(texts)
          while (!isComplete(state)) {
            const text = expectedText(t, state)
            const piece = t.pieces.find((p) => p.text === text && !state.slots.includes(p.id))!
            const next = placePiece(t, state, piece.id)
            expect(next.result).toBe('placed')
            state = next.state
          }
        }
      }
    }
  })
})
