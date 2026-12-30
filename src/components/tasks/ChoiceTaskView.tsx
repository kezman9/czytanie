import { useEffect, useState } from 'react'
import { spellOut, useChoiceTask, useReading, useSpeech } from '../../hooks'
import type { ChoiceTask, DifficultyKind } from '../../types'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { SyllableBreakdown } from '../ui/SyllableBreakdown'
import { TaskLayout } from './TaskLayout'

const instructions = {
  letters: 'Jaką literę słyszysz?',
  join: 'Połącz litery. Jaka to sylaba?',
  syllables: 'Jaką sylabę słyszysz?',
  picture: 'Co jest na obrazku?',
  listen: 'Jaki wyraz słyszysz?',
} as Record<string, string>

export function ChoiceTaskView({ task, onDone }: { task: ChoiceTask; onDone(): void }) {
  const { speak, listen } = useSpeech()
  const { format } = useReading()
  const { wrong, done, hintId, choose } = useChoiceTask(task)
  const [swaying, setSwaying] = useState<string | null>(null)
  const { prompt, answer } = task
  const kind = answer.speech.kind as DifficultyKind

  useEffect(() => {
    if (prompt.type === 'listen') void speak(prompt.speech)
  }, [prompt, speak])

  const onChoose = (id: string, text: string) => {
    if (choose(id)) void speak(spellOut(answer.syllables, answer.speech))
    else {
      setSwaying(id)
      void speak({ kind, text })
    }
  }

  return (
    <TaskLayout instruction={instructions[task.activity]!} prompt={
      <>
        {prompt.type === 'listen' && (
          <button type="button" onClick={() => listen(kind, answer.speech.text)}
            className="grid size-36 place-items-center rounded-full bg-accent text-on-accent shadow-tile active:translate-y-0.5 sm:size-44">
            <Icon name="sound" className="size-20" />
            <span className="sr-only">Posłuchaj jeszcze raz</span>
          </button>
        )}
        {prompt.type === 'picture' && (
          <>
            <div role="img" aria-label="Obrazek do zadania" className="text-[7rem] leading-tight sm:text-[9rem]">{prompt.emoji}</div>
            <Button icon="sound" onClick={() => listen(kind, answer.speech.text)}>Podpowiedź</Button>
          </>
        )}
        {prompt.type === 'join' && (
          <div className={`flex items-center text-6xl font-bold transition-all duration-500 sm:text-7xl md:text-8xl ${done ? 'gap-0' : 'gap-4'}`}>
            {prompt.parts.map((part, i) => (
              <div key={part} className="contents">
                {i === 1 && !done && <span aria-hidden="true" className="text-4xl text-muted">+</span>}
                <button type="button" onClick={() => listen('phoneme', part)}
                  className={`min-h-28 min-w-24 px-5 shadow-tile sm:min-h-32 sm:min-w-28 md:min-h-44 md:min-w-40 ${i ? 'bg-syl-b' : 'bg-syl-a'} ${done ? (i ? 'rounded-r-3xl' : 'rounded-l-3xl') : 'rounded-3xl'}`}>
                  {format(part)}
                </button>
              </div>
            ))}
          </div>
        )}
      </>
    }>
      {done ? (
        <div className="flex animate-arrive flex-col items-center gap-6">
          {prompt.type === 'listen' && answer.emoji && <div aria-hidden="true" className="text-7xl">{answer.emoji}</div>}
          <button type="button" onClick={() => listen(kind, answer.speech.text)}
            className="min-h-16 rounded-2xl px-4 text-5xl font-bold sm:text-6xl">
            {format(answer.speech.text)}
          </button>
          {kind !== 'phoneme' && <SyllableBreakdown syllables={answer.syllables} />}
          <Button variant="primary" icon="next" className="min-h-16 px-8 text-2xl" onClick={onDone}>Dalej</Button>
        </div>
      ) : (
        <div className={`grid w-full max-w-md gap-4 md:max-w-xl md:gap-5 ${kind === 'word' ? 'grid-cols-1' : task.options.length === 4 ? 'grid-cols-2' : 'grid-cols-3 landscape:grid-cols-1'}`}>
          {task.options.map((o) => {
            const isWrong = wrong.includes(o.id)
            return (
              <button key={o.id} type="button" disabled={isWrong} onClick={() => onChoose(o.id, o.text)}
                className={`min-h-20 rounded-3xl border-4 px-3 font-bold shadow-tile transition-opacity active:translate-y-0.5 sm:min-h-24 md:min-h-30 ${kind === 'word' ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-4xl sm:text-5xl md:text-6xl'} ${o.id === hintId ? 'animate-invite border-hint-line bg-hint' : 'border-line bg-card'} ${isWrong ? 'opacity-40' : ''} ${o.id === swaying ? 'animate-sway' : ''}`}>
                {format(o.text)}
              </button>
            )
          })}
        </div>
      )}
    </TaskLayout>
  )
}
