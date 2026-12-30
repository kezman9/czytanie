import { activities, levels, recommendedPath, stickers } from '../data'
import { hardestItems, recommendStep, starsFor, totalStars } from '../services/progress'
import type { ActivityId, ActivityStep, Progress } from '../types'
import { useApp } from './useApp'

const none: Progress = { stars: {}, stickers: [], difficulty: {} }

/** Ćwiczenia, naklejki i postępy aktywnego dziecka. */
export function useCatalog() {
  const { profile } = useApp()
  const progress = profile?.progress ?? none
  return {
    levels,
    activities,
    stickers,
    stars: totalStars(progress),
    ownedStickers: progress.stickers,
    recommended: recommendStep(progress, recommendedPath)!,
    hardest: hardestItems(progress),
    starsFor: (step: ActivityStep) => starsFor(progress, step),
  }
}

export const findActivity = (id: ActivityId) => activities.find((a) => a.id === id)!

export function parseStep(activity: string | undefined, tier: string | undefined): ActivityStep | null {
  const found = activities.find((a) => a.id === activity)
  const foundTier = found?.tiers.find((t) => String(t.tier) === tier)
  return found && foundTier ? { activity: found.id, tier: foundTier.tier } : null
}
