import { useState } from 'react'
import { findActivity, navigate, useApp, useCatalog, useRound } from '../../hooks'
import type { ActivityStep, Sticker } from '../../types'
import { BuildTaskView } from '../tasks/BuildTaskView'
import { ChoiceTaskView } from '../tasks/ChoiceTaskView'
import { ReadTaskView } from '../tasks/ReadTaskView'
import { Button, IconButton } from '../ui/Button'
import { Cat } from '../ui/Cat'
import { Star } from '../ui/Icon'
import { StickerArt } from '../ui/StickerArt'

function RoundComplete({ stickers, onRepeat, step }: { stickers: Sticker[]; onRepeat(): void; step: ActivityStep }) {
  const { profile } = useApp()
  const { recommended } = useCatalog()
  const isSame = recommended.activity === step.activity && recommended.tier === step.tier
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-6 px-4 py-8 text-center">
      <div className="flex items-center gap-4">
        <Cat color={profile!.catColor} happy className="size-40 sm:size-52" />
        <Star className="size-24 animate-arrive sm:size-32" />
      </div>
      <h1 className="text-4xl font-bold">Masz gwiazdkę!</h1>
      {stickers.map((s) => (
        <div key={s.id} className="flex animate-arrive items-center gap-4 rounded-3xl bg-card p-4 pr-7 text-left shadow-tile">
          <StickerArt id={s.id} className="size-24" />
          <p className="text-xl">Nowa naklejka<strong className="block text-2xl">{s.title}</strong></p>
        </div>
      ))}
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="primary" icon="next" className="min-h-16 px-8 text-2xl"
          onClick={() => (isSame ? onRepeat() : navigate(`/gra/${recommended.activity}/${recommended.tier}`))}>
          Czytamy dalej
        </Button>
        {!isSame && <Button className="min-h-16" onClick={onRepeat}>Jeszcze raz</Button>}
        <Button icon="home" className="min-h-16" onClick={() => navigate('/')}>Koniec</Button>
      </div>
    </main>
  )
}

function Round({ step, onRepeat }: { step: ActivityStep; onRepeat(): void }) {
  const { task, index, total, earned, next } = useRound(step)
  if (earned) return <RoundComplete stickers={earned} onRepeat={onRepeat} step={step} />
  const level = findActivity(step.activity).level
  
  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col gap-4 overflow-x-clip px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
      <header className="flex items-center gap-4">
        <IconButton icon="back" label="Wróć" onClick={() => navigate(`/poziom/${level}`)} />
        <div role="img" aria-label={`Zadanie ${index + 1} z ${total}`} className="flex flex-1 justify-center gap-3 pr-14">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={`size-5 rounded-full border-2 border-accent ${i < index ? 'bg-accent' : i === index ? 'bg-accent-soft' : ''}`} />
          ))}
        </div>
      </header>
      {task.kind === 'choice' && <ChoiceTaskView key={task.id} task={task} onDone={next} />}
      {task.kind === 'build' && <BuildTaskView key={task.id} task={task} onDone={next} />}
      {task.kind === 'read' && <ReadTaskView key={task.id} task={task} onDone={next} />}
    </div>
  )
}

export function RoundScreen({ step }: { step: ActivityStep }) {
  const [attempt, setAttempt] = useState(0)
  return <Round key={attempt} step={step} onRepeat={() => setAttempt((n) => n + 1)} />
}
