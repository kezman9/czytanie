import { describe, expect, it } from 'vitest'
import { BACKUP_KEY, CAT_COLORS, createRepository, defaultAppData, parseAppData, STORAGE_KEY } from '.'

const memory = (initial: Record<string, string> = {}) => {
  const map = new Map(Object.entries(initial))
  return { map, getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v) }
}
const profile = {
  id: 'p1', name: 'Zosia', catColor: 'gray',
  reading: { letterCase: 'natural', phonemeMode: true },
  progress: {
    stars: { 'join-1': 2 }, stickers: ['paw'],
    difficulty: { 'syllable:ma': { kind: 'syllable', text: 'ma', listens: 1, mistakes: 2 } },
  },
}
const valid = { version: 1, activeProfileId: 'p1', profiles: [profile], device: { theme: 'dark', voiceUri: 'x', rate: 0.7 } }

describe('parseAppData', () => {
  it('zachowuje poprawne dane', () => expect(parseAppData(valid)).toEqual(valid))
  it('zachowuje każdego z 20 kotów', () => {
    expect(CAT_COLORS).toHaveLength(20)
    const profiles = CAT_COLORS.map((catColor) => ({ ...profile, id: catColor, catColor }))
    expect(parseAppData({ ...valid, profiles }).profiles.map((p) => p.catColor)).toEqual(CAT_COLORS)
  })
  it.each([[null], ['tekst'], [[]], [{ profiles: 'nie' }]])('dla %j zwraca domyślne', (v) =>
    expect(parseAppData(v)).toEqual(defaultAppData()))
  it('naprawia pojedyncze pola i zachowuje resztę', () => {
    const data = parseAppData({
      ...valid,
      activeProfileId: 'nieznany',
      device: { theme: 'różowy', rate: 99 },
      profiles: [
        { ...profile, catColor: 'niebieski', progress: { stars: { a: -1, b: 'x', c: 3 }, stickers: ['paw', 5, 'paw'], difficulty: { z: { kind: '?' } } } },
        { id: 'bez-imienia' },
        profile,
      ],
    })
    expect(data.activeProfileId).toBeNull()
    expect(data.device).toEqual({ theme: 'system', voiceUri: null, rate: 1.1 })
    expect(data.profiles).toHaveLength(1)
    expect(data.profiles[0]).toMatchObject({ catColor: 'ginger', progress: { stars: { c: 3 }, stickers: ['paw'], difficulty: {} } })
  })
})

describe('createRepository', () => {
  it('zapisuje i odczytuje', () => {
    const repo = createRepository(memory())
    expect(repo.save(parseAppData(valid))).toBe(true)
    expect(repo.load()).toEqual(valid)
  })
  it('odkłada uszkodzony JSON do kopii', () => {
    const storage = memory({ [STORAGE_KEY]: '{zepsute' })
    expect(createRepository(storage).load()).toEqual(defaultAppData())
    expect(storage.map.get(BACKUP_KEY)).toBe('{zepsute')
  })
  it('działa bez localStorage i przy braku miejsca', () => {
    expect(createRepository(null).load()).toEqual(defaultAppData())
    expect(createRepository(null).save(defaultAppData())).toBe(false)
    const full = { getItem: () => null, setItem: () => { throw new Error('quota') } }
    expect(createRepository(full).save(defaultAppData())).toBe(false)
  })
})
