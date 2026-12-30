import { useState, type ReactNode } from 'react'
import { navigate, RATE, useApp, useCatalog, useReading, useSpeech } from '../../hooks'
import type { DifficultyKind, LetterCase, ThemePreference, VoiceStatus } from '../../types'
import { Button } from '../ui/Button'
import { Page } from '../ui/Page'
import { ProfileForm } from '../ui/ProfileForm'

const statusText: Record<VoiceStatus, string> = {
  ready: 'Polski głos jest dostępny.',
  loading: 'Urządzenie nie podało jeszcze listy głosów. Naciśnij „Wypróbuj głos”, aby sprawdzić, czy słychać lektora.',
  missing:
    'Brak polskiego głosu na tym urządzeniu. Zamiast dźwięku pokażemy tekst w dymku. Na Androidzie wyszukaj w ustawieniach systemu „zamiana tekstu na mowę” i pobierz język polski.',
  unsupported: 'Ta przeglądarka nie obsługuje lektora. Zamiast dźwięku pokażemy tekst w dymku. Spróbuj w Chrome.',
}
const kindNames: Record<DifficultyKind, string> = { phoneme: 'głoska', syllable: 'sylaba', word: 'słowo' }

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-3xl bg-card p-5 shadow-tile">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  )
}

function Choices<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly (readonly [T, string])[]; onChange(value: T): void
}) {
  return (
    <div role="group" aria-label={label} className="grid gap-2 sm:grid-cols-3">
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}
          className={`min-h-14 rounded-2xl border-4 px-3 text-lg ${id === value ? 'border-accent bg-accent-soft font-bold' : 'border-line bg-page'}`}>
          {text}
        </button>
      ))}
    </div>
  )
}

export function SettingsScreen() {
  const { data, profile, saveFailed, updateReading, updateDevice, updateProfile, deleteProfile, clearDifficulties } = useApp()
  const { status, voices, speak } = useSpeech()
  const { hardest } = useCatalog()
  const { format } = useReading()
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState<'stats' | 'profile' | null>(null)
  const { reading } = profile!
  const { device } = data

  return (
    <Page title="Ustawienia" back="/">
      {saveFailed && (
        <p role="alert" className="rounded-2xl border-2 border-hint-line bg-hint p-4 text-lg">
          Nie udało się zapisać postępów w pamięci urządzenia. Sprawdź wolne miejsce i czy przeglądarka nie działa w trybie prywatnym.
        </p>
      )}
      <main className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
        <Section title={`Czytanie: ${profile!.name}`}>
          <Choices<LetterCase> label="Wielkość liter" value={reading.letterCase}
            options={[['upper', 'WIELKIE'], ['lower', 'małe'], ['natural', 'Jak w książce']]}
            onChange={(letterCase) => updateReading({ letterCase })} />
          <button type="button" role="switch" aria-checked={reading.phonemeMode}
            onClick={() => updateReading({ phonemeMode: !reading.phonemeMode })}
            className="flex min-h-16 items-center justify-between gap-4 text-left text-lg">
            <span><strong className="block">Pokazuj głoski</strong>Pod sylabami pojawią się pojedyncze głoski do odsłuchu.</span>
            <span aria-hidden="true" className={`flex h-9 w-16 shrink-0 items-center rounded-full border-2 border-accent p-1 ${reading.phonemeMode ? 'justify-end bg-accent' : 'bg-page'}`}>
              <span className={`size-6 rounded-full ${reading.phonemeMode ? 'bg-on-accent' : 'bg-accent'}`} />
            </span>
          </button>
        </Section>

        <Section title="Lektor">
          <p role="status" className={`rounded-2xl p-3 text-lg ${status === 'ready' ? 'bg-accent-soft' : 'border-2 border-hint-line bg-hint'}`}>{statusText[status]}</p>
          {voices.length > 1 && (
            <label className="flex flex-col gap-1 text-lg">
              Głos
              <select value={device.voiceUri ?? voices[0]!.uri} onChange={(e) => updateDevice({ voiceUri: e.target.value })}
                className="min-h-14 w-full min-w-0 rounded-2xl border-2 border-line bg-page px-3">
                {voices.map((v) => <option key={v.uri} value={v.uri}>{v.name}</option>)}
              </select>
            </label>
          )}
          <label className="flex flex-col text-lg">
            Tempo mówienia
            <input type="range" min={RATE.min} max={RATE.max} step={RATE.step} value={device.rate}
              onChange={(e) => updateDevice({ rate: Number(e.target.value) })} className="h-14 w-full accent-accent" />
            <span className="flex justify-between text-base text-muted"><span>wolniej</span><span>szybciej</span></span>
          </label>
          <Button icon="sound" onClick={() => void speak({ kind: 'sentence', text: 'Ala ma kota.' })}>Wypróbuj głos</Button>
        </Section>

        <Section title="Trudne sylaby i słowa">
          {hardest.length === 0 ? (
            <p className="text-lg text-muted">Lista jest pusta. Pojawią się tu elementy, których dziecko często słucha lub które myli.</p>
          ) : (
            <>
              <table className="w-full text-left text-lg">
                <thead className="text-base text-muted">
                  <tr><th className="font-normal">Element</th><th className="text-right font-normal">Odsłuchy</th><th className="text-right font-normal">Pomyłki</th></tr>
                </thead>
                <tbody>
                  {hardest.map((e) => (
                    <tr key={`${e.kind}:${e.text}`} className="border-t border-line">
                      <td className="py-2"><strong>{format(e.text)}</strong> <span className="text-base text-muted">{kindNames[e.kind]}</span></td>
                      <td className="text-right tabular-nums">{e.listens}</td>
                      <td className="text-right tabular-nums">{e.mistakes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {confirming === 'stats' ? (
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary" onClick={() => { clearDifficulties(); setConfirming(null) }}>Tak, wyzeruj</Button>
                  <Button onClick={() => setConfirming(null)}>Anuluj</Button>
                </div>
              ) : (
                <Button onClick={() => setConfirming('stats')}>Wyzeruj statystyki</Button>
              )}
            </>
          )}
        </Section>

        <Section title="Wygląd">
          <Choices<ThemePreference> label="Motyw" value={device.theme}
            options={[['light', 'Jasny'], ['dark', 'Ciemny'], ['system', 'Jak w systemie']]}
            onChange={(theme) => updateDevice({ theme })} />
        </Section>

        <Section title="Profil i dane">
          {editing ? (
            <ProfileForm initial={profile!} submitLabel="Zapisz" onCancel={() => setEditing(false)}
              onSubmit={(name, catColor) => { updateProfile({ name, catColor }); setEditing(false) }} />
          ) : (
            <Button onClick={() => setEditing(true)}>Zmień imię lub kota</Button>
          )}
          {/*
            EKSPORT (zaślepka): przyszła funkcja zapisze wynik `repository.load()` jako plik JSON,
            np. przez Blob i <a download>. Import przejdzie przez `parseAppData`, które waliduje dane.
            Dodaj akcję `exportProgress` w src/hooks/useApp.tsx i usuń `disabled`.
          */}
          <Button disabled>Eksportuj postępy (wkrótce)</Button>
          {confirming === 'profile' ? (
            <div className="flex flex-col gap-3 rounded-2xl border-2 border-hint-line bg-hint p-4">
              <p className="text-lg">Usunąć profil {profile!.name} razem z gwiazdkami i naklejkami? Tego nie można cofnąć.</p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" onClick={() => { deleteProfile(profile!.id); navigate('/') }}>Tak, usuń</Button>
                <Button onClick={() => setConfirming(null)}>Anuluj</Button>
              </div>
            </div>
          ) : (
            <Button onClick={() => setConfirming('profile')}>Usuń profil</Button>
          )}
        </Section>
      </main>
    </Page>
  )
}
