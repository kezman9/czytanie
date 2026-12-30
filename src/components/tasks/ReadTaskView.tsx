import { useState } from 'react'
import { useReading, useSpeech } from '../../hooks'
import type { ReadTask } from '../../types'
import { Button } from '../ui/Button'
import { SyllableBreakdown } from '../ui/SyllableBreakdown'
import { TaskLayout } from './TaskLayout'

export function ReadTaskView({ task, onDone }: { task: ReadTask; onDone(): void }) {
  const { speak, listen, active } = useSpeech()
  const { formatInSentence, sentenceSpeech } = useReading()
  const [selected, setSelected] = useState<number | null>(null)
  const { words, hintEmojiOrSvg } = task.sentence
  const readingAll = active?.item.kind === 'sentence'

  return (
    <TaskLayout instruction="Przeczytaj zdanie. Dotknij słowa, aby je usłyszeć." prompt={
      <>
        <div role="img" aria-label="Obrazek do zdania" className="text-[5.5rem] leading-tight sm:text-[7rem]">{hintEmojiOrSvg}</div>
        <Button icon="sound" onClick={() => { setSelected(null); void speak(sentenceSpeech(task.sentence)) }}>
          Całe zdanie
        </Button>
      </>
    }>
      <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2" role="group" aria-label="Zdanie">
        {words.map((word, i) => (
          <button key={i} type="button" aria-pressed={selected === i}
            onClick={() => { setSelected(i); listen('word', word.text) }}
            className={`min-h-16 min-w-14 rounded-2xl border-4 px-3 text-4xl font-bold sm:text-5xl ${selected === i ? 'border-accent bg-accent-soft' : readingAll ? 'border-transparent bg-accent-soft' : 'border-transparent'}`}>
            {formatInSentence(word.text, i)}{i === words.length - 1 && '.'}
          </button>
        ))}
      </div>
      <div className="flex min-h-20 items-center">
        {selected !== null && <SyllableBreakdown key={selected} syllables={words[selected]!.syllables} />}
      </div>
      <Button variant="primary" icon="check" className="min-h-16 px-8 text-2xl" onClick={onDone}>Przeczytane</Button>
    </TaskLayout>
  )
}
