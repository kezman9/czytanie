import { useState } from 'react'
import { navigate, useApp } from '../../hooks'
import { Button, PolanaLink } from '../ui/Button'
import { Cat } from '../ui/Cat'
import { ProfileForm } from '../ui/ProfileForm'

export function ProfileScreen() {
  const { data, createProfile, selectProfile } = useApp()
  const [adding, setAdding] = useState(false)
  const showForm = adding || data.profiles.length === 0
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-8">
      <PolanaLink />
      <div className="my-auto flex flex-col gap-8 pt-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">Czytanie z kotem</h1>
          <p className="mt-2 text-xl text-muted">{showForm ? 'Kto będzie czytać?' : 'Kto dziś czyta?'}</p>
        </div>
        {showForm ? (
          <div className="mx-auto w-full max-w-lg rounded-3xl bg-card p-5 shadow-tile sm:p-7">
            <ProfileForm submitLabel="Zaczynamy" onCancel={data.profiles.length ? () => setAdding(false) : undefined}
              onSubmit={(name, color) => { createProfile(name, color); navigate('/') }} />
          </div>
        ) : (
          <>
            <ul className="flex flex-wrap justify-center gap-4">
              {data.profiles.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => { selectProfile(p.id); navigate('/') }}
                    className="flex w-40 flex-col items-center gap-2 rounded-3xl bg-card p-4 text-2xl font-bold shadow-tile active:translate-y-0.5">
                    <Cat color={p.catColor} className="size-28" />
                    <span className="max-w-full break-words">{p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Button icon="plus" className="self-center" onClick={() => setAdding(true)}>Dodaj dziecko</Button>
          </>
        )}
      </div>
    </main>
  )
}
