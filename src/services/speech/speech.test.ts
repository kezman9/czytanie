import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSpeechPlayer, polishVoices, voiceStatus, type SpeechPlayerDeps } from '.'

const voice = (lang: string, uri = lang) => ({ lang, voiceURI: uri, name: uri }) as SpeechSynthesisVoice

function setup(voices: SpeechSynthesisVoice[], over: Partial<SpeechPlayerDeps> = {}) {
  const spoken: SpeechSynthesisUtterance[] = []
  const synth = { speak: vi.fn((u: SpeechSynthesisUtterance) => void spoken.push(u)), cancel: vi.fn(), getVoices: () => voices }
  const onActiveChange = vi.fn()
  const player = createSpeechPlayer({
    synth, onActiveChange,
    createUtterance: (text) => ({ text }) as SpeechSynthesisUtterance,
    playFile: () => ({ finished: Promise.resolve(), stop: () => {} }),
    getSettings: () => ({ rate: 0.7, voiceUri: 'b' }),
    recordings: {}, phonemePronunciation: { b: 'by' }, ...over,
  })
  const end = (i: number) => spoken[i]!.onend!({} as SpeechSynthesisEvent)
  return { player, spoken, synth, onActiveChange, end }
}
const tick = () => vi.advanceTimersByTimeAsync(0)

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

describe('głosy', () => {
  it('rozpoznaje polskie głosy także w zapisie Androida', () => {
    expect(polishVoices([voice('pl_PL'), voice('en-US'), voice('pl-PL'), voice('pl')])).toHaveLength(3)
  })
  it('określa stan', () => {
    expect(voiceStatus(null)).toBe('unsupported')
    expect(voiceStatus({ getVoices: () => [] })).toBe('loading')
    expect(voiceStatus({ getVoices: () => [voice('en-US')] })).toBe('missing')
    expect(voiceStatus({ getVoices: () => [voice('pl_PL')] })).toBe('ready')
  })
})

describe('createSpeechPlayer', () => {
  it('używa wybranego głosu, tempa, małych liter i poprawionej wymowy', async () => {
    const t = setup([voice('pl-PL', 'a'), voice('pl-PL', 'b')])
    const done = t.player.speak([{ kind: 'syllable', text: 'MA' }, { kind: 'phoneme', text: 'B' }])
    expect(t.spoken[0]).toMatchObject({ text: 'ma', rate: 0.7, lang: 'pl-PL', voice: { voiceURI: 'b' } })
    t.end(0)
    await tick()
    expect(t.spoken[1]!.text).toBe('by')
    t.end(1)
    expect(await done).toBe(true)
    expect(t.onActiveChange).toHaveBeenLastCalledWith(null)
  })

  it('nowa wypowiedź przerywa poprzednią razem z resztą kolejki', async () => {
    const t = setup([voice('pl-PL')])
    const first = t.player.speak([{ kind: 'word', text: 'kot' }, { kind: 'word', text: 'pies' }])
    const second = t.player.speak({ kind: 'word', text: 'dom' })
    expect(await first).toBe(false)
    expect(t.synth.cancel).toHaveBeenCalledTimes(2)
    t.end(1)
    expect(await second).toBe(true)
    expect(t.spoken.map((u) => u.text)).toEqual(['kot', 'dom'])
  })

  it('kończy, gdy przeglądarka zgubi zdarzenie końca', async () => {
    const t = setup([voice('pl-PL')])
    const done = t.player.speak({ kind: 'word', text: 'kot' })
    await vi.advanceTimersByTimeAsync(10_000)
    expect(await done).toBe(true)
  })

  it('bez polskiego głosu nie czyta obcym, tylko pokazuje tekst', async () => {
    const t = setup([voice('en-US')])
    const done = t.player.speak({ kind: 'word', text: 'kot' })
    expect(t.onActiveChange).toHaveBeenLastCalledWith(expect.objectContaining({ audible: false }))
    await vi.advanceTimersByTimeAsync(2000)
    expect(await done).toBe(true)
    expect(t.synth.speak).not.toHaveBeenCalled()
  })

  it('woli nagranie, a przy jego błędzie wraca do syntezy', async () => {
    const recordings = { 'phoneme:b': 'nagrania/b.mp3' }
    const ok = setup([voice('pl-PL')], { recordings })
    expect(await ok.player.speak({ kind: 'phoneme', text: 'B' })).toBe(true)
    expect(ok.spoken).toHaveLength(0)

    const broken = setup([voice('pl-PL')], {
      recordings, playFile: () => ({ finished: Promise.reject(new Error('404')), stop: () => {} }),
    })
    const done = broken.player.speak({ kind: 'phoneme', text: 'B' })
    await tick()
    broken.end(0)
    expect(await done).toBe(true)
    expect(broken.spoken[0]!.text).toBe('by')
  })

  it('cancel zatrzymuje nagranie i czyści stan', async () => {
    const stop = vi.fn()
    const t = setup([], { recordings: { 'word:kot': 'x' }, playFile: () => ({ finished: new Promise(() => {}), stop }) })
    const done = t.player.speak({ kind: 'word', text: 'kot' })
    t.player.cancel()
    expect(await done).toBe(false)
    expect(stop).toHaveBeenCalledOnce()
    expect(t.onActiveChange).toHaveBeenLastCalledWith(null)
  })
})
