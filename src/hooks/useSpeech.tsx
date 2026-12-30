import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { phonemePronunciation, recordings } from '../data'
import { createSpeechPlayer, polishVoices, voiceStatus, type ActiveSpeech } from '../services/speech'
import type { DifficultyKind, SpeechItem, VoiceInfo, VoiceStatus } from '../types'
import { useApp } from './useApp'

interface SpeechContextValue {
  status: VoiceStatus
  voices: VoiceInfo[]
  active: ActiveSpeech | null
  speak(items: SpeechItem | readonly SpeechItem[]): Promise<boolean>
  /** Odsłuch na prośbę dziecka: liczy się w statystyce trudnych elementów. */
  listen(kind: DifficultyKind, text: string): void
  cancel(): void
}

const SpeechContext = createContext<SpeechContextValue | null>(null)

const browserSynth = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
    ? window.speechSynthesis
    : null

function playFile(url: string) {
  const audio = new Audio(url)
  const finished = new Promise<void>((resolve, reject) => {
    audio.onended = () => resolve()
    audio.onerror = () => reject(new Error(`Nie można odtworzyć: ${url}`))
    audio.play().catch(reject)
  })
  return { finished, stop: () => audio.pause() }
}

export function SpeechProvider({ children }: { children: ReactNode }) {
  const { data, recordEvent } = useApp()
  const [synth] = useState(browserSynth)
  const [active, setActive] = useState<ActiveSpeech | null>(null)
  const readVoices = useCallback(
    () => ({ status: voiceStatus(synth), voices: synth ? polishVoices(synth.getVoices()) : [] }),
    [synth],
  )
  const [voiceState, setVoiceState] = useState(readVoices)

  const settings = useRef(data.device)
  useEffect(() => { settings.current = data.device }, [data.device])

  const [player] = useState(() =>
    createSpeechPlayer({
      synth, playFile, recordings, phonemePronunciation,
      createUtterance: (text) => new SpeechSynthesisUtterance(text),
      getSettings: () => settings.current,
      onActiveChange: setActive,
    }),
  )

  useEffect(() => {
    if (!synth) return
    const refresh = () => setVoiceState(readVoices())
    refresh()
    synth.addEventListener?.('voiceschanged', refresh)
    // Android potrafi udostępnić głosy bez zdarzenia „voiceschanged”.
    const timers = [500, 2000, 5000].map((ms) => setTimeout(refresh, ms))
    return () => {
      synth.removeEventListener?.('voiceschanged', refresh)
      timers.forEach(clearTimeout)
    }
  }, [synth, readVoices])

  useEffect(() => {
    const onHide = () => { if (document.hidden) player.cancel() }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [player])

  const value = useMemo(
    () => ({
      ...voiceState, active,
      speak: player.speak,
      cancel: player.cancel,
      listen(kind: DifficultyKind, text: string) {
        recordEvent('listen', kind, text)
        void player.speak({ kind, text })
      },
    }),
    [voiceState, active, player, recordEvent],
  )
  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>
}

export function useSpeech() {
  const value = useContext(SpeechContext)
  if (!value) throw new Error('useSpeech wymaga SpeechProvider')
  return value
}
