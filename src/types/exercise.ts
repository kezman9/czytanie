import type { ActivityId, Sentence } from './content'
import type { SpeechItem } from './speech'

export type Rng = () => number

export interface ChoiceOption {
  id: string
  text: string
}

/** Wybierz właściwą odpowiedź do obrazka, odsłuchu albo połączenia liter. */
export interface ChoiceTask {
  kind: 'choice'
  id: string
  activity: ActivityId
  prompt:
    | { type: 'listen'; speech: SpeechItem }
    | { type: 'picture'; emoji: string }
    | { type: 'join'; parts: readonly [string, string] }
  options: readonly ChoiceOption[]
  answerId: string
  answer: { speech: SpeechItem; syllables: readonly string[]; emoji?: string }
}

export interface Piece {
  id: string
  text: string
}

/** Ułóż elementy w jednej z dopuszczalnych kolejności. */
export interface BuildTask {
  kind: 'build'
  id: string
  activity: ActivityId
  unit: 'syllable' | 'word'
  emoji: string
  pieces: readonly Piece[]
  /** Pierwsza kolejność jest podstawowa. */
  acceptedOrders: readonly (readonly string[])[]
  answer: SpeechItem
}

export interface ReadTask {
  kind: 'read'
  id: string
  activity: ActivityId
  sentence: Sentence
}

export type Task = ChoiceTask | BuildTask | ReadTask

export interface BuildState {
  slots: readonly (string | null)[]
  mistakes: number
}

export type PlaceResult = 'placed' | 'wrong' | 'ignored'
