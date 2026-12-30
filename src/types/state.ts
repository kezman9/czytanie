import type { LetterCase } from './content'

/** Wygląd kota. Wartości trafiają do zapisu, więc istniejących nie zmieniaj ani nie usuwaj. */
export type CatColor =
  | 'ginger' | 'gray' | 'black' | 'cream' | 'white'
  | 'siamese' | 'tuxedo' | 'calico' | 'chocolate' | 'spotted'
  | 'blue' | 'pink' | 'mint' | 'lavender' | 'bow'
  | 'glasses' | 'scarf' | 'crown' | 'flower' | 'cap'
export type ThemePreference = 'light' | 'dark' | 'system'
export type DifficultyKind = 'phoneme' | 'syllable' | 'word'

export interface DifficultyEntry {
  kind: DifficultyKind
  text: string
  listens: number
  mistakes: number
}

export interface Progress {
  /** Klucz: `<ćwiczenie>-<stopień>`, wartość: liczba ukończonych rund. */
  stars: Readonly<Record<string, number>>
  stickers: readonly string[]
  difficulty: Readonly<Record<string, DifficultyEntry>>
}

export interface ReadingSettings {
  letterCase: LetterCase
  phonemeMode: boolean
}

export interface Profile {
  id: string
  name: string
  catColor: CatColor
  reading: ReadingSettings
  progress: Progress
}

export interface DeviceSettings {
  theme: ThemePreference
  voiceUri: string | null
  rate: number
}

export interface AppData {
  version: number
  activeProfileId: string | null
  profiles: readonly Profile[]
  device: DeviceSettings
}
