import type { BuildState, BuildTask, PlaceResult } from '../../types'

/** Po tylu pomyłkach z rzędu podświetla się właściwy element. */
export const HINT_AFTER = 2

export const initialBuildState = (task: BuildTask): BuildState => ({
  slots: Array.from({ length: task.acceptedOrders[0]!.length }, () => null),
  mistakes: 0,
})

const textOf = (task: BuildTask, pieceId: string | null) => task.pieces.find((p) => p.id === pieceId)?.text

/** Kolejności zgodne z tym, co już leży na swoich miejscach. */
const possibleOrders = (task: BuildTask, state: BuildState) =>
  task.acceptedOrders.filter((order) =>
    state.slots.every((pieceId, i) => pieceId === null || textOf(task, pieceId) === order[i]),
  )

export const isComplete = (state: BuildState) => state.slots.every((s) => s !== null)

/** Tekst, którego brakuje w danym (domyślnie pierwszym wolnym) miejscu. */
export function expectedText(task: BuildTask, state: BuildState, slot = state.slots.indexOf(null)) {
  return possibleOrders(task, state)[0]?.[slot]
}

export function placePiece(
  task: BuildTask,
  state: BuildState,
  pieceId: string,
  slot = state.slots.indexOf(null),
): { state: BuildState; result: PlaceResult } {
  const text = textOf(task, pieceId)
  if (text === undefined || state.slots[slot] !== null || state.slots.includes(pieceId)) {
    return { state, result: 'ignored' }
  }
  if (!possibleOrders(task, state).some((order) => order[slot] === text)) {
    return { state: { ...state, mistakes: state.mistakes + 1 }, result: 'wrong' }
  }
  return {
    state: { slots: state.slots.map((s, i) => (i === slot ? pieceId : s)), mistakes: 0 },
    result: 'placed',
  }
}

export function hintPieceId(task: BuildTask, state: BuildState): string | null {
  if (state.mistakes < HINT_AFTER || isComplete(state)) return null
  const expected = expectedText(task, state)
  return task.pieces.find((p) => p.text === expected && !state.slots.includes(p.id))?.id ?? null
}
