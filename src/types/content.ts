export type Tier = 1 | 2 | 3
export type LetterCase = 'upper' | 'lower' | 'natural'

export interface Letter {
  id: string
  text: string
  isVowel: boolean
  tier: Tier
}

/** Sylaba otwarta powstała z połączenia spółgłoski (lub dwuznaku) i samogłoski. */
export interface SyllableItem {
  id: string
  text: string
  parts: readonly [string, string]
  tier: Tier
}

export type WordCategory = 'sylaby-otwarte' | 'dwusylabowe-i-krotkie' | 'dwuznaki'

export interface Word {
  id: string
  word: string
  syllables: readonly string[]
  level: Tier
  category: WordCategory
  hasDigraphs: boolean
  hintEmojiOrSvg: string
}

export interface SentenceWord {
  /** Forma słownikowa: wielka litera tylko w imionach. */
  text: string
  syllables: readonly string[]
}

export interface Sentence {
  id: string
  words: readonly SentenceWord[]
  /** Inne poprawne kolejności słów (poza podstawową). */
  alternativeOrders: readonly (readonly string[])[]
  level: 1 | 2
  hasDigraphs: boolean
  hintEmojiOrSvg: string
}

export type ActivityId =
  | 'letters'
  | 'join'
  | 'syllables'
  | 'build'
  | 'picture'
  | 'listen'
  | 'read'
  | 'scramble'

export interface Activity {
  id: ActivityId
  level: 1 | 2 | 3 | 4
  title: string
  description: string
  tiers: readonly { tier: Tier; label: string }[]
}

export interface Level {
  id: 1 | 2 | 3 | 4
  title: string
  description: string
}

export interface ActivityStep {
  activity: ActivityId
  tier: Tier
}

export interface Sticker {
  id: string
  title: string
  /** Łączna liczba gwiazdek potrzebna do zdobycia. */
  stars: number
}
