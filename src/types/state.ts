import type { LetterCase } from './content'

export type CatColor = 'ginger' | 'gray' | 'black' | 'cream'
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
