import { useMemo } from 'react'
import { formatText, isVowel, sentenceText, sentenceWords, splitPhonemes } from '../services/text'
import type { Sentence, SpeechItem } from '../types'
import { useApp } from './useApp'

/** Pisownia i podział tekstu według ustawień dziecka. */
export function useReading() {
  const { profile } = useApp()
  const letterCase = profile?.reading.letterCase ?? 'upper'
  const phonemeMode = profile?.reading.phonemeMode ?? false
  return useMemo(
    () => ({
      phonemeMode,
      isVowel,
      splitPhonemes,
      format: (text: string) => formatText(text, letterCase),
      /** Słowo na danym miejscu w zdaniu: pierwsze dostaje wielką literę. */
      formatInSentence: (text: string, index: number) =>
        formatText(index === 0 ? sentenceText([text]).slice(0, -1) : text, letterCase),
      sentenceSpeech: (sentence: Sentence): SpeechItem => ({
        kind: 'sentence', text: sentenceText(sentenceWords(sentence)),
      }),
    }),
    [letterCase, phonemeMode],
  )
}

/** Najpierw sylaby, potem całe słowo. */
export function spellOut(syllables: readonly string[], whole: SpeechItem): SpeechItem[] {
  if (syllables.length < 2) return [whole]
  return [...syllables.map((text): SpeechItem => ({ kind: 'syllable', text })), whole]
}
