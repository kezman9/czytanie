import type { SpeechItem, VoiceInfo, VoiceStatus } from '../../types'

/** Android zwraca „pl_PL”, inne systemy „pl-PL”. */
const isPolish = (voice: SpeechSynthesisVoice) => /^pl([-_]|$)/i.test(voice.lang)

export const polishVoices = (voices: readonly SpeechSynthesisVoice[]): VoiceInfo[] =>
  voices.filter(isPolish).map((v) => ({ uri: v.voiceURI, name: v.name }))

export function voiceStatus(synth: Pick<SpeechSynthesis, 'getVoices'> | null): VoiceStatus {
  if (!synth) return 'unsupported'
  const voices = synth.getVoices()
  if (voices.length === 0) return 'loading'
  return voices.some(isPolish) ? 'ready' : 'missing'
}

export interface ActiveSpeech {
  item: SpeechItem
  index: number
  total: number
  /** false: dźwięku nie ma, więc interfejs pokazuje tekst w dymku. */
  audible: boolean
}

export interface SpeechPlayerDeps {
  synth: Pick<SpeechSynthesis, 'speak' | 'cancel' | 'getVoices'> | null
  createUtterance: (text: string) => SpeechSynthesisUtterance
  playFile: (url: string) => { finished: Promise<void>; stop: () => void }
  getSettings: () => { rate: number; voiceUri: string | null }
  recordings: Readonly<Record<string, string>>
  phonemePronunciation: Readonly<Record<string, string>>
  onActiveChange?: (active: ActiveSpeech | null) => void
}

export interface SpeechPlayer {
  /** Czyta po kolei; true, gdy doszło do końca bez przerwania. */
  speak(items: SpeechItem | readonly SpeechItem[]): Promise<boolean>
  cancel(): void
}

const SILENT_ITEM_MS = 1600

export function createSpeechPlayer(deps: SpeechPlayerDeps): SpeechPlayer {
  let session = 0
  let stopCurrent: (() => void) | null = null

  const setActive = (active: ActiveSpeech | null) => deps.onActiveChange?.(active)

  function stop() {
    session += 1
    stopCurrent?.()
    stopCurrent = null
    deps.synth?.cancel()
  }

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const timer = setTimeout(resolve, ms)
      stopCurrent = () => { clearTimeout(timer); resolve() }
    })

  function synthesize(text: string): Promise<void> {
    const synth = deps.synth!
    const { rate, voiceUri } = deps.getSettings()
    const voices = synth.getVoices().filter(isPolish)
    const utterance = deps.createUtterance(text)
    utterance.lang = 'pl-PL'
    utterance.rate = rate
    const voice = voices.find((v) => v.voiceURI === voiceUri) ?? voices[0]
    if (voice) utterance.voice = voice
    return new Promise((resolve) => {
      // Niektóre przeglądarki gubią zdarzenie „end”, stąd limit czasu.
      const timer = setTimeout(() => finish(), 4000 + (text.length * 200) / rate)
      const finish = () => { clearTimeout(timer); resolve() }
      utterance.onend = finish
      utterance.onerror = finish
      stopCurrent = finish
      synth.speak(utterance)
    })
  }

  async function playRecording(url: string): Promise<boolean> {
    try {
      const playback = deps.playFile(url)
      let release = () => {}
      const stopped = new Promise<void>((resolve) => { release = resolve })
      stopCurrent = () => { playback.stop(); release() }
      await Promise.race([playback.finished, stopped])
      return true
    } catch {
      return false
    }
  }

  return {
    async speak(input) {
      stop()
      const own = session
      const items = 'kind' in input ? [input] : input
      for (const [index, item] of items.entries()) {
        const text = item.text.toLocaleLowerCase('pl')
        const recording = deps.recordings[`${item.kind}:${text}`]
        const status = voiceStatus(deps.synth)
        const canSynthesize = status === 'ready' || status === 'loading'
        const show = (audible: boolean) => setActive({ item, index, total: items.length, audible })

        show(!!recording || canSynthesize)
        const played = recording ? await playRecording(recording) : false
        if (own !== session) return false
        if (!played) {
          if (canSynthesize) {
            // Wielkie litery bywają literowane, więc synteza dostaje małe.
            await synthesize(item.kind === 'phoneme' ? (deps.phonemePronunciation[text] ?? text) : text)
          } else {
            show(false)
            await wait(SILENT_ITEM_MS)
          }
        }
        if (own !== session) return false
      }
      stopCurrent = null
      setActive(null)
      return true
    },
    cancel() {
      stop()
      setActive(null)
    },
  }
}
