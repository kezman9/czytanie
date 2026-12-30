import type { ReactNode } from 'react'

/** Pion: polecenie nad odpowiedziami. Poziom: obok siebie. */
export function TaskLayout({ instruction, prompt, children }: { instruction: string; prompt: ReactNode; children: ReactNode }) {
  return (
    <main className="grid flex-1 content-center gap-6 landscape:grid-cols-2 landscape:items-center landscape:gap-10">
      <section className="flex flex-col items-center gap-5 text-center">
        <h2 className="text-xl text-muted sm:text-2xl">{instruction}</h2>
        {prompt}
      </section>
      <section className="flex flex-col items-center gap-6">{children}</section>
    </main>
  )
}
