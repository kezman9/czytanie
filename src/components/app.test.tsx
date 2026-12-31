// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../App'
import { sentences, syllables, words } from '../data'
import { createRepository, defaultAppData, defaultReading, emptyProgress } from '../services/storage'

const repo = createRepository(window.localStorage)
const progress = () => repo.load().profiles[0]!.progress
const go = (hash: string) => {
  window.location.hash = hash
  fireEvent(window, new HashChangeEvent('hashchange'))
}
const seed = (reading = defaultReading()) =>
  repo.save({
    ...defaultAppData(), activeProfileId: 'p',
    profiles: [{ id: 'p', name: 'Zosia', catColor: 'ginger', reading, progress: emptyProgress() }],
  })
const up = (s: string) => s.toLocaleUpperCase('pl')

beforeEach(() => { window.localStorage.clear(); window.location.hash = '' })
afterEach(cleanup)

describe('profil', () => {
  it('tworzy profil i pokazuje ekran główny z poleceniem kota', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText('Imię lub pseudonim'), 'Zosia')
    await userEvent.click(screen.getByRole('button', { name: 'Szary kot' }))
    await userEvent.click(screen.getByRole('button', { name: 'Zaczynamy' }))
    expect(screen.getByRole('heading', { name: 'Cześć, Zosia!' })).toBeTruthy()
    expect(screen.getByText(/Połącz litery/)).toBeTruthy()
    expect(repo.load().profiles[0]).toMatchObject({ name: 'Zosia', catColor: 'gray' })
  })
})

describe('powrót do Polany', () => {
  const link = () => screen.queryByRole('link', { name: 'Wróć do Polany' })
  it('jest na ekranie startowym, a nie ma go w trakcie rundy', () => {
    render(<App />)
    expect(link()?.getAttribute('href')).toBe('https://kezman9.github.io/')
    cleanup()
    seed()
    render(<App />)
    expect(link()).toBeTruthy()
    go('#/gra/join/1')
    expect(link()).toBeNull()
  })
})

describe('pełne rundy', () => {
  it('łączenie liter: 5 zadań daje gwiazdkę i naklejkę', async () => {
    seed()
    window.location.hash = '#/gra/join/1'
    render(<App />)
    for (let i = 0; i < 5; i += 1) {
      const options = screen.getAllByRole('button').map((b) => b.textContent)
      const parts = options.slice(1, 3).join('')
      expect(syllables.some((s) => up(s.text) === parts)).toBe(true)
      await userEvent.click(screen.getByRole('button', { name: parts }))
      await userEvent.click(screen.getByRole('button', { name: 'Dalej' }))
    }
    expect(screen.getByRole('heading', { name: 'Masz gwiazdkę!' })).toBeTruthy()
    expect(screen.getByText('Kocia łapka')).toBeTruthy()
    expect(progress()).toMatchObject({ stars: { 'join-1': 1 }, stickers: ['paw'] })
  })

  it('wyraz do obrazka: pomyłka trafia do statystyki i nie blokuje', async () => {
    seed()
    window.location.hash = '#/gra/picture/1'
    render(<App />)
    const emoji = screen.getByRole('img', { name: 'Obrazek do zadania' }).textContent
    const word = words.find((w) => w.hintEmojiOrSvg === emoji)!
    const options = screen.getAllByRole('button').filter((b) => words.some((w) => up(w.word) === b.textContent))
    const wrong = options.filter((b) => b.textContent !== up(word.word))
    for (const b of wrong) await userEvent.click(b)
    expect(progress().difficulty[`word:${word.word}`]).toMatchObject({ mistakes: 2 })
    const right = screen.getByRole('button', { name: up(word.word) })
    expect(right.className).toContain('bg-hint')
    await userEvent.click(right)
    expect(within(screen.getByRole('group', { name: 'Sylaby' })).getAllByRole('button').map((b) => b.textContent))
      .toEqual(word.syllables.map(up))
  })

  it('układanie wyrazu dotknięciem', async () => {
    seed()
    window.location.hash = '#/gra/build/1'
    render(<App />)
    const emoji = screen.getByRole('img', { name: 'Obrazek do zadania' }).textContent
    const word = words.find((w) => w.hintEmojiOrSvg === emoji)!
    for (const s of word.syllables) {
      const tray = screen.getByRole('group', { name: 'Sylaby do ułożenia' })
      const tile = within(tray).getAllByRole<HTMLButtonElement>('button').find((b) => !b.disabled && b.textContent === up(s))!
      await userEvent.click(tile)
    }
    expect(screen.getByRole('group', { name: 'Twój wyraz' }).textContent).toBe(up(word.word))
    expect(screen.getByRole('button', { name: 'Dalej' })).toBeTruthy()
  })

  it('rozsypanka w naturalnej pisowni daje poprawne zdanie', async () => {
    seed({ letterCase: 'natural', phonemeMode: false })
    window.location.hash = '#/gra/scramble/1'
    render(<App />)
    const tray = () => within(screen.getByRole('group', { name: 'Słowa do ułożenia' })).getAllByRole<HTMLButtonElement>('button')
    const key = (list: (string | null)[]) => [...list].sort().join(' ')
    const sentence = sentences.find((s) => key(s.words.map((w) => w.text)) === key(tray().map((b) => b.textContent)))!
    for (const { text } of sentence.words) await userEvent.click(tray().find((b) => !b.disabled && b.textContent === text)!)
    const built = screen.getByRole('group', { name: 'Twoje zdanie' }).textContent!
    expect(built).toBe(`${up(built[0]!)}${sentence.words.map((w) => w.text).join('').slice(1)}.`)
  })

  it('czytanie: słowo pokazuje sylaby i głoski', async () => {
    seed({ letterCase: 'upper', phonemeMode: true })
    window.location.hash = '#/gra/read/1'
    render(<App />)
    const sentence = within(screen.getByRole('group', { name: 'Zdanie' })).getAllByRole('button')
    await userEvent.click(sentence.at(-1)!)
    const shown = screen.getByRole('group', { name: 'Sylaby' })
    expect(within(shown).getAllByRole('group', { name: 'Głoski' }).map((g) => g.textContent).join('.') + '.')
      .toBe(within(shown).getAllByRole('group', { name: 'Głoski' }).map((g) => g.previousSibling!.textContent).join('.') + '.')
  })
})

describe('ustawienia', () => {
  it('zmienia wielkość liter i motyw, zeruje statystyki', async () => {
    seed()
    const data = repo.load()
    repo.save({ ...data, profiles: [{ ...data.profiles[0]!, progress: { stars: { 'join-1': 1 }, stickers: [], difficulty: { 'syllable:rze': { kind: 'syllable', text: 'rze', listens: 2, mistakes: 1 } } } }] })
    render(<App />)
    go('#/ustawienia')
    expect(screen.getByText('RZE')).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: 'małe' }))
    expect(screen.getByText('rze')).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: 'Ciemny' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    await userEvent.click(screen.getByRole('button', { name: 'Wyzeruj statystyki' }))
    await userEvent.click(screen.getByRole('button', { name: 'Tak, wyzeruj' }))
    expect(progress()).toMatchObject({ stars: { 'join-1': 1 }, difficulty: {} })
    expect(screen.getByRole<HTMLButtonElement>('button', { name: /wkrótce/ }).disabled).toBe(true)
  })
})
