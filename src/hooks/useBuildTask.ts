import { useState } from 'react'
import { expectedText, hintPieceId, initialBuildState, isComplete, placePiece } from '../services/exercises'
import type { BuildTask, PlaceResult } from '../types'
import { useApp } from './useApp'

export function useBuildTask(task: BuildTask) {
  const { recordEvent } = useApp()
  const [state, setState] = useState(() => initialBuildState(task))
  return {
    slots: state.slots,
    done: isComplete(state),
    hintId: hintPieceId(task, state),
    place(pieceId: string, slot?: number): PlaceResult {
      const target = slot ?? state.slots.indexOf(null)
      const { state: next, result } = placePiece(task, state, pieceId, target)
      if (result === 'wrong') {
        const expected = expectedText(task, state, target)
        if (expected) recordEvent('mistake', task.unit, expected)
      }
      setState(next)
      return result
    },
  }
}
