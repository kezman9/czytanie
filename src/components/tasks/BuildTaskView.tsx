import { DndContext, PointerSensor, useDraggable, useDroppable, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { useState, type ReactNode } from 'react'
import { spellOut, useBuildTask, useReading, useSpeech } from '../../hooks'
import type { BuildTask, Piece } from '../../types'
import { Button } from '../ui/Button'
import { SyllableBreakdown } from '../ui/SyllableBreakdown'
import { TaskLayout } from './TaskLayout'

const tileSize = 'min-h-18 min-w-18 rounded-2xl px-4 text-3xl font-bold sm:min-h-20 sm:min-w-20 sm:text-4xl md:min-h-26 md:min-w-26 md:text-5xl'

function PieceTile({ piece, label, used, hinted, swaying, onTap }: {
  piece: Piece; label: string; used: boolean; hinted: boolean; swaying: boolean; onTap(): void
}) {
  const { setNodeRef, listeners, transform, isDragging } = useDraggable({ id: piece.id, disabled: used })
  return (
    <button ref={setNodeRef} type="button" {...listeners} onClick={onTap} disabled={used}
      style={transform ? { translate: `${transform.x}px ${transform.y}px` } : undefined}
      className={`touch-none border-4 shadow-tile ${tileSize} ${used ? 'invisible' : ''} ${hinted ? 'animate-invite border-hint-line bg-hint' : 'border-line bg-card'} ${isDragging ? 'relative z-20' : 'transition-[translate] duration-300'} ${swaying ? 'animate-sway' : ''}`}>
      {label}
    </button>
  )
}

function Slot({ index, children }: { index: number; children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: index, disabled: !!children })
  return (
    <div ref={setNodeRef} data-testid="slot"
      className={children ? '' : `border-4 border-dashed ${tileSize} ${isOver ? 'border-accent bg-accent-soft' : 'border-muted'}`}>
      {children}
    </div>
  )
}

export function BuildTaskView({ task, onDone }: { task: BuildTask; onDone(): void }) {
  const { speak, listen } = useSpeech()
  const { format, formatInSentence, phonemeMode } = useReading()
  const { slots, done, hintId, place } = useBuildTask(task)
  const [swaying, setSwaying] = useState<{ id: string; count: number } | null>(null)
  // Przeciąganie zaczyna się po 8 px, więc zwykłe dotknięcie układa element.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))
  const isSentence = task.unit === 'word'
  const syllables = task.acceptedOrders[0]!
  const pieceText = (id: string) => task.pieces.find((p) => p.id === id)!.text

  const tryPlace = (id: string, slot?: number) => {
    const result = place(id, slot)
    if (result === 'ignored') return
    if (result === 'wrong') setSwaying((s) => ({ id, count: (s?.count ?? 0) + 1 }))
    const isLast = result === 'placed' && slots.filter((s) => s === null).length === 1
    if (!isLast) void speak({ kind: task.unit, text: pieceText(id) })
    else if (!isSentence) void speak(spellOut(syllables, task.answer))
    else {
      const target = slot ?? slots.indexOf(null)
      const text = slots.map((s, i) => pieceText(i === target ? id : s!)).join(' ')
      void speak({ kind: 'sentence', text })
    }
  }

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (over) tryPlace(String(active.id), Number(over.id))
  }

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd} accessibility={{
      screenReaderInstructions: { draggable: '' },
      announcements: { onDragStart: () => undefined, onDragOver: () => undefined, onDragEnd: () => undefined, onDragCancel: () => undefined },
    }}>
      <TaskLayout instruction={isSentence ? 'Ułóż zdanie' : 'Ułóż wyraz z sylab'} prompt={
        <>
          <div role="img" aria-label="Obrazek do zadania" className="text-[5.5rem] leading-tight sm:text-[7rem]">{task.emoji}</div>
          <Button icon="sound" onClick={() => (isSentence ? void speak(task.answer) : listen('word', task.answer.text))}>
            Posłuchaj
          </Button>
        </>
      }>
        <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label={isSentence ? 'Twoje zdanie' : 'Twój wyraz'}>
          {slots.map((pieceId, i) => (
            <Slot key={i} index={i}>
              {pieceId && (
                <button type="button" onClick={() => listen(task.unit, pieceText(pieceId))}
                  className={`animate-arrive shadow-tile ${tileSize} ${i % 2 ? 'bg-syl-b' : 'bg-syl-a'}`}>
                  {isSentence ? formatInSentence(pieceText(pieceId), i) : format(pieceText(pieceId))}
                </button>
              )}
            </Slot>
          ))}
          {isSentence && <span className="text-4xl font-bold" aria-hidden="true">.</span>}
        </div>
        {done ? (
          <div className="flex animate-arrive flex-col items-center gap-5">
            {!isSentence && (
              <>
                <p className="text-4xl font-bold sm:text-5xl">{format(task.answer.text)}</p>
                {phonemeMode && <SyllableBreakdown syllables={syllables} />}
              </>
            )}
            <Button variant="primary" icon="next" className="min-h-16 px-8 text-2xl" onClick={onDone}>Dalej</Button>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-4" role="group" aria-label={isSentence ? 'Słowa do ułożenia' : 'Sylaby do ułożenia'}>
            {task.pieces.map((p) => (
              // Zmiana klucza po pomyłce uruchamia animację od nowa.
              <PieceTile key={swaying?.id === p.id ? `${p.id}-${swaying.count}` : p.id} piece={p} label={format(p.text)}
                used={slots.includes(p.id)} hinted={p.id === hintId} swaying={swaying?.id === p.id} onTap={() => tryPlace(p.id)} />
            ))}
          </div>
        )}
      </TaskLayout>
    </DndContext>
  )
}
