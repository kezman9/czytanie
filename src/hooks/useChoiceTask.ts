import { useState } from 'react'
import { HINT_AFTER } from '../services/exercises'
import type { ChoiceTask, DifficultyKind } from '../types'
import { useApp } from './useApp'

export function useChoiceTask(task: ChoiceTask) {
  const { recordEvent } = useApp()
  const [wrong, setWrong] = useState<readonly string[]>([])
  const [done, setDone] = useState(false)
  return {
    wrong,
    done,
    hintId: !done && wrong.length >= HINT_AFTER ? task.answerId : null,
    choose(optionId: string): boolean {
      if (optionId === task.answerId) {
        setDone(true)
        return true
      }
      setWrong((w) => [...w, optionId])
      recordEvent('mistake', task.answer.speech.kind as DifficultyKind, task.answer.speech.text)
      return false
    },
  }
}
