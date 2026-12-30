import type { ReactNode } from 'react'
import { navigate } from '../../hooks'
import { IconButton } from './Button'

/** Wspólny układ ekranu: przycisk powrotu, tytuł i treść. */
export function Page({ title, back, aside, children }: { title: string; back: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-5 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
      <header className="flex items-center gap-4">
        <IconButton icon="back" label="Wróć" onClick={() => navigate(back)} />
        <h1 className="min-w-0 flex-1 text-2xl font-bold sm:text-3xl">{title}</h1>
        {aside}
      </header>
      {children}
    </div>
  )
}
