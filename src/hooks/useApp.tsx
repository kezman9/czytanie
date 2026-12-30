import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { stickers } from '../data'
import { clearDifficulty, completeRound, recordDifficulty } from '../services/progress'
import { createRepository, defaultReading, emptyProgress, type AppDataRepository } from '../services/storage'
import type {
  ActivityStep, AppData, CatColor, DeviceSettings, DifficultyKind, Profile, Progress, ReadingSettings, Sticker,
} from '../types'

interface AppContextValue {
  data: AppData
  profile: Profile | null
  saveFailed: boolean
  createProfile(name: string, catColor: CatColor): void
  updateProfile(changes: Partial<Pick<Profile, 'name' | 'catColor'>>): void
  deleteProfile(id: string): void
  selectProfile(id: string | null): void
  updateReading(changes: Partial<ReadingSettings>): void
  updateDevice(changes: Partial<DeviceSettings>): void
  /** Zapisuje gwiazdkę i zwraca nowe naklejki. */
  finishRound(step: ActivityStep): Sticker[]
  recordEvent(event: 'listen' | 'mistake', kind: DifficultyKind, text: string): void
  clearDifficulties(): void
}

const AppContext = createContext<AppContextValue | null>(null)

function browserRepository() {
  try {
    return createRepository(window.localStorage)
  } catch {
    return createRepository(null)
  }
}

export function AppProvider({ children, repository }: { children: ReactNode; repository?: AppDataRepository }) {
  const [repo] = useState(() => repository ?? browserRepository())
  const [data, setData] = useState(() => repo.load())
  const [saveFailed, setSaveFailed] = useState(false)
  const latest = useRef(data)

  const update = useCallback((change: (current: AppData) => AppData) => {
    latest.current = change(latest.current)
    setData(latest.current)
    setSaveFailed(!repo.save(latest.current))
  }, [repo])

  const actions = useMemo(() => {
    const updateActive = (change: (p: Profile) => Profile) =>
      update((d) => ({ ...d, profiles: d.profiles.map((p) => (p.id === d.activeProfileId ? change(p) : p)) }))
    const updateProgress = (change: (p: Progress) => Progress) =>
      updateActive((p) => ({ ...p, progress: change(p.progress) }))

    return {
      createProfile(name: string, catColor: CatColor) {
        const id = `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
        const created: Profile = { id, name, catColor, reading: defaultReading(), progress: emptyProgress() }
        update((d) => ({ ...d, activeProfileId: id, profiles: [...d.profiles, created] }))
      },
      updateProfile: (changes: Partial<Pick<Profile, 'name' | 'catColor'>>) =>
        updateActive((p) => ({ ...p, ...changes })),
      deleteProfile: (id: string) =>
        update((d) => ({
          ...d,
          activeProfileId: d.activeProfileId === id ? null : d.activeProfileId,
          profiles: d.profiles.filter((p) => p.id !== id),
        })),
      selectProfile: (id: string | null) => update((d) => ({ ...d, activeProfileId: id })),
      updateReading: (changes: Partial<ReadingSettings>) =>
        updateActive((p) => ({ ...p, reading: { ...p.reading, ...changes } })),
      updateDevice: (changes: Partial<DeviceSettings>) =>
        update((d) => ({ ...d, device: { ...d.device, ...changes } })),
      finishRound(step: ActivityStep) {
        let earned: Sticker[] = []
        updateProgress((p) => {
          const result = completeRound(p, step, stickers)
          earned = result.newStickers
          return result.progress
        })
        return earned
      },
      recordEvent: (event: 'listen' | 'mistake', kind: DifficultyKind, text: string) =>
        updateProgress((p) => recordDifficulty(p, event, kind, text)),
      clearDifficulties: () => updateProgress(clearDifficulty),
    }
  }, [update])

  const value = useMemo(
    () => ({
      data, saveFailed, ...actions,
      profile: data.profiles.find((p) => p.id === data.activeProfileId) ?? null,
    }),
    [data, saveFailed, actions],
  )
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp wymaga AppProvider')
  return value
}
