import { useState } from 'react'
import { letters, sentences, syllables, words } from '../data'
import { createRound } from '../services/exercises'
import type { ActivityStep, Sticker } from '../types'
import { useApp } from './useApp'

const content = { letters, syllables, words, sentences }

export function useRound(step: ActivityStep) {
  const { finishRound } = useApp()
  const [tasks] = useState(() => createRound(step, content, Math.random))
  const [index, setIndex] = useState(0)
  const [earned, setEarned] = useState<Sticker[] | null>(null)

  return {
    task: tasks[index]!,
    index,
    total: tasks.length,
    /** null: runda trwa; lista: runda ukończona (z nowymi naklejkami lub bez). */
    earned,
    next() {
      if (earned) return
      if (index + 1 < tasks.length) setIndex(index + 1)
      else setEarned(finishRound(step))
    },
  }
}
