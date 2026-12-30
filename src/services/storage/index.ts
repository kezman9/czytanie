import type {
  AppData, CatColor, DeviceSettings, DifficultyEntry, DifficultyKind, Profile, Progress, ReadingSettings,
} from '../../types'

export const SCHEMA_VERSION = 1
export const STORAGE_KEY = 'czytanie-z-kotem'
export const BACKUP_KEY = `${STORAGE_KEY}.uszkodzone`
export const RATE = { min: 0.5, max: 1.1, step: 0.1, default: 0.8 } as const
export const NAME_MAX_LENGTH = 16

// Record wymusza w kompilacji, że żaden kot nie zostanie pominięty przy odczycie.
const CAT_COLOR_SET: Record<CatColor, true> = {
  ginger: true, gray: true, black: true, cream: true, white: true,
  siamese: true, tuxedo: true, calico: true, chocolate: true, spotted: true,
  blue: true, pink: true, mint: true, lavender: true, bow: true,
  glasses: true, scarf: true, crown: true, flower: true, cap: true,
}
export const CAT_COLORS = Object.keys(CAT_COLOR_SET) as readonly CatColor[]
const KINDS: readonly DifficultyKind[] = ['phoneme', 'syllable', 'word']

export const emptyProgress = (): Progress => ({ stars: {}, stickers: [], difficulty: {} })
export const defaultReading = (): ReadingSettings => ({ letterCase: 'upper', phonemeMode: false })
export const defaultDevice = (): DeviceSettings => ({ theme: 'system', voiceUri: null, rate: RATE.default })
export const defaultAppData = (): AppData => ({
  version: SCHEMA_VERSION, activeProfileId: null, profiles: [], device: defaultDevice(),
})

type Raw = Record<string, unknown>
const isRecord = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v)
const record = (v: unknown): Raw => (isRecord(v) ? v : {})
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0)
const oneOf = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback

function parseProgress(value: unknown): Progress {
  const raw = record(value)
  const stars = Object.entries(record(raw.stars))
    .map(([key, n]) => [key, count(n)] as const)
    .filter(([, n]) => n > 0)
  const difficulty = Object.entries(record(raw.difficulty)).flatMap(([key, item]) => {
    const entry = record(item)
    if (!KINDS.includes(entry.kind as DifficultyKind) || !text(entry.text)) return []
    const parsed: DifficultyEntry = {
      kind: entry.kind as DifficultyKind,
      text: text(entry.text),
      listens: count(entry.listens),
      mistakes: count(entry.mistakes),
    }
    return [[key, parsed] as const]
  })
  return {
    stars: Object.fromEntries(stars),
    stickers: [...new Set(list(raw.stickers).filter((s): s is string => typeof s === 'string'))],
    difficulty: Object.fromEntries(difficulty),
  }
}

function parseProfile(value: unknown): Profile[] {
  const raw = record(value)
  const id = text(raw.id)
  const name = text(raw.name).slice(0, NAME_MAX_LENGTH)
  if (!id || !name) return []
  const reading = record(raw.reading)
  return [{
    id,
    name,
    catColor: oneOf(raw.catColor, CAT_COLORS, 'ginger'),
    reading: {
      letterCase: oneOf(reading.letterCase, ['upper', 'lower', 'natural'], 'upper'),
      phonemeMode: reading.phonemeMode === true,
    },
    progress: parseProgress(raw.progress),
  }]
}

/** Nigdy nie rzuca: błędne pola dostają wartości domyślne, a poprawne zostają. */
export function parseAppData(value: unknown): AppData {
  const raw = record(value)
  const profiles = list(raw.profiles)
    .flatMap(parseProfile)
    .filter((p, i, all) => all.findIndex((x) => x.id === p.id) === i)
  const device = record(raw.device)
  const rate = typeof device.rate === 'number' && Number.isFinite(device.rate) ? device.rate : RATE.default
  return {
    // Przyszłe migracje: sprawdź raw.version i przekształć dane przed parsowaniem.
    version: SCHEMA_VERSION,
    activeProfileId: profiles.find((p) => p.id === raw.activeProfileId)?.id ?? null,
    profiles,
    device: {
      theme: oneOf(device.theme, ['light', 'dark', 'system'], 'system'),
      voiceUri: text(device.voiceUri) || null,
      rate: Math.min(RATE.max, Math.max(RATE.min, rate)),
    },
  }
}

export interface AppDataRepository {
  load(): AppData
  /** Zwraca false, gdy zapis się nie udał (np. brak miejsca, tryb prywatny). */
  save(data: AppData): boolean
}

export function createRepository(storage: Pick<Storage, 'getItem' | 'setItem'> | null): AppDataRepository {
  return {
    load() {
      let saved: string | null = null
      try {
        saved = storage?.getItem(STORAGE_KEY) ?? null
        return saved ? parseAppData(JSON.parse(saved)) : defaultAppData()
      } catch {
        // Zachowaj nieczytelny zapis, zanim następny save() go nadpisze.
        try {
          if (saved) storage?.setItem(BACKUP_KEY, saved)
        } catch { /* brak miejsca */ }
        return defaultAppData()
      }
    },
    save(data) {
      if (!storage) return false
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(data))
        return true
      } catch {
        return false
      }
    },
  }
}
