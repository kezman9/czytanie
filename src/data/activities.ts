import type { Activity, ActivityStep, Level } from '../types'

export const levels: readonly Level[] = [
  { id: 1, title: 'Litery i sylaby', description: 'Poznaj litery i połącz je w sylaby' },
  { id: 2, title: 'Układanie wyrazów', description: 'Złóż wyraz z sylab' },
  { id: 3, title: 'Czytanie wyrazów', description: 'Przeczytaj i wybierz wyraz' },
  { id: 4, title: 'Krótkie zdania', description: 'Czytaj i układaj zdania' },
]

const wordTiers = [
  { tier: 1, label: 'Łatwe' },
  { tier: 2, label: 'Trudniejsze' },
  { tier: 3, label: 'sz, cz, rz, ch, dz' },
] as const
const letterTiers = [
  { tier: 1, label: 'Pierwsze' },
  { tier: 2, label: 'Kolejne' },
  { tier: 3, label: 'sz, cz, rz, ch, dz' },
] as const
const sentenceTiers = [
  { tier: 1, label: 'Łatwe' },
  { tier: 2, label: 'sz, cz, rz, ch, dz' },
] as const

export const activities: readonly Activity[] = [
  { id: 'letters', level: 1, title: 'Znajdź literę', description: 'Posłuchaj i wskaż literę', tiers: letterTiers },
  { id: 'join', level: 1, title: 'Połącz litery', description: 'Dwie litery tworzą sylabę', tiers: letterTiers },
  { id: 'syllables', level: 1, title: 'Znajdź sylabę', description: 'Posłuchaj i wskaż sylabę', tiers: letterTiers },
  { id: 'build', level: 2, title: 'Ułóż wyraz', description: 'Ułóż sylaby po kolei', tiers: wordTiers },
  { id: 'picture', level: 3, title: 'Wyraz do obrazka', description: 'Co widzisz na obrazku?', tiers: wordTiers },
  { id: 'listen', level: 3, title: 'Wyraz ze słuchu', description: 'Posłuchaj i wskaż wyraz', tiers: wordTiers },
  { id: 'read', level: 4, title: 'Czytaj zdanie', description: 'Dotknij słowa, aby je usłyszeć', tiers: sentenceTiers },
  { id: 'scramble', level: 4, title: 'Ułóż zdanie', description: 'Ułóż słowa po kolei', tiers: sentenceTiers },
]

/** Kolejność polecana przez kota: dziecko zna litery, więc zaczyna od łączenia. */
export const recommendedPath: readonly ActivityStep[] = [
  { activity: 'join', tier: 1 },
  { activity: 'syllables', tier: 1 },
  { activity: 'build', tier: 1 },
  { activity: 'picture', tier: 1 },
  { activity: 'join', tier: 2 },
  { activity: 'syllables', tier: 2 },
  { activity: 'listen', tier: 1 },
  { activity: 'read', tier: 1 },
  { activity: 'build', tier: 2 },
  { activity: 'picture', tier: 2 },
  { activity: 'listen', tier: 2 },
  { activity: 'scramble', tier: 1 },
  { activity: 'letters', tier: 3 },
  { activity: 'join', tier: 3 },
  { activity: 'syllables', tier: 3 },
  { activity: 'build', tier: 3 },
  { activity: 'picture', tier: 3 },
  { activity: 'listen', tier: 3 },
  { activity: 'read', tier: 2 },
  { activity: 'scramble', tier: 2 },
]
