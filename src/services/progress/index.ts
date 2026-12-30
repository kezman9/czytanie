import type { ActivityStep, DifficultyEntry, DifficultyKind, Progress, Sticker } from '../../types'

/** Po tylu gwiazdkach kot poleca następny krok ze ścieżki. */
export const STARS_TO_ADVANCE = 2
const MISTAKE_WEIGHT = 2

export const stepKey = (step: ActivityStep) => `${step.activity}-${step.tier}`
export const starsFor = (progress: Progress, step: ActivityStep) => progress.stars[stepKey(step)] ?? 0
export const totalStars = (progress: Progress) => Object.values(progress.stars).reduce((sum, n) => sum + n, 0)

/** Dodaje gwiazdkę za rundę i zwraca nowo zdobyte naklejki. */
export function completeRound(
  progress: Progress,
  step: ActivityStep,
  stickers: readonly Sticker[],
): { progress: Progress; newStickers: Sticker[] } {
  const stars = { ...progress.stars, [stepKey(step)]: starsFor(progress, step) + 1 }
  const total = totalStars({ ...progress, stars })
  const newStickers = stickers.filter((s) => s.stars <= total && !progress.stickers.includes(s.id))
  return {
    progress: { ...progress, stars, stickers: [...progress.stickers, ...newStickers.map((s) => s.id)] },
    newStickers,
  }
}

export function recommendStep(progress: Progress, path: readonly ActivityStep[]): ActivityStep | null {
  if (path.length === 0) return null
  return (
    path.find((step) => starsFor(progress, step) < STARS_TO_ADVANCE) ??
    path.reduce((least, step) => (starsFor(progress, step) < starsFor(progress, least) ? step : least))
  )
}

export function recordDifficulty(
  progress: Progress,
  event: 'listen' | 'mistake',
  kind: DifficultyKind,
  text: string,
): Progress {
  const normalized = text.toLocaleLowerCase('pl')
  const key = `${kind}:${normalized}`
  const entry = progress.difficulty[key] ?? { kind, text: normalized, listens: 0, mistakes: 0 }
  const updated: DifficultyEntry = {
    ...entry,
    listens: entry.listens + (event === 'listen' ? 1 : 0),
    mistakes: entry.mistakes + (event === 'mistake' ? 1 : 0),
  }
  return { ...progress, difficulty: { ...progress.difficulty, [key]: updated } }
}

export const difficultyScore = (e: DifficultyEntry) => e.mistakes * MISTAKE_WEIGHT + e.listens

export function hardestItems(progress: Progress, limit = 20): DifficultyEntry[] {
  return Object.values(progress.difficulty)
    .sort((a, b) => difficultyScore(b) - difficultyScore(a) || a.text.localeCompare(b.text, 'pl'))
    .slice(0, limit)
}

export const clearDifficulty = (progress: Progress): Progress => ({ ...progress, difficulty: {} })
