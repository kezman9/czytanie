import type {
  ActivityStep, BuildTask, ChoiceTask, Letter, ReadTask, Rng, Sentence, SyllableItem, Task, Word,
} from '../../types'
import { sentenceWords, soundKey } from '../text'

export const ROUND_SIZE = 5

export interface Content {
  letters: readonly Letter[]
  syllables: readonly SyllableItem[]
  words: readonly Word[]
  sentences: readonly Sentence[]
}

export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

/** Dobiera błędne odpowiedzi: nigdy nie brzmią jak właściwa, a podobne mają pierwszeństwo. */
function withDistractors<T extends { id: string; text: string }>(
  answer: T, pool: readonly T[], count: number, rng: Rng, similarity: (item: T) => number,
) {
  const used = new Set([soundKey(answer.text)])
  const distractors = shuffle(pool, rng)
    .sort((a, b) => similarity(b) - similarity(a))
    .filter((item) => {
      const key = soundKey(item.text)
      if (used.has(key)) return false
      used.add(key)
      return true
    })
    .slice(0, count)
  return shuffle([answer, ...distractors], rng).map(({ id, text }) => ({ id, text }))
}

function letterTask(letter: Letter, pool: readonly Letter[], rng: Rng): ChoiceTask {
  const speech = { kind: 'phoneme', text: letter.text } as const
  return {
    kind: 'choice', id: letter.id, activity: 'letters',
    prompt: { type: 'listen', speech },
    options: withDistractors(letter, pool, 3, rng, () => 0),
    answerId: letter.id,
    answer: { speech, syllables: [letter.text] },
  }
}

function syllableTask(
  activity: 'join' | 'syllables', item: SyllableItem, pool: readonly SyllableItem[], rng: Rng,
): ChoiceTask {
  const speech = { kind: 'syllable', text: item.text } as const
  const similarity = (other: SyllableItem) => other.parts.filter((p, i) => p === item.parts[i]).length
  return {
    kind: 'choice', id: item.id, activity,
    prompt: activity === 'join' ? { type: 'join', parts: item.parts } : { type: 'listen', speech },
    options: withDistractors(item, pool, 2, rng, similarity),
    answerId: item.id,
    answer: { speech, syllables: [item.text] },
  }
}

function wordTask(activity: 'picture' | 'listen', word: Word, pool: readonly Word[], rng: Rng): ChoiceTask {
  const speech = { kind: 'word', text: word.word } as const
  const asOption = (w: Word) => ({ id: w.id, text: w.word, emoji: w.hintEmojiOrSvg })
  const similarity = (o: { text: string }) => (word.level > 1 && o.text[0] === word.word[0] ? 1 : 0)
  return {
    kind: 'choice', id: word.id, activity,
    prompt: activity === 'picture' ? { type: 'picture', emoji: word.hintEmojiOrSvg } : { type: 'listen', speech },
    options: withDistractors(
      asOption(word),
      pool.filter((w) => w.hintEmojiOrSvg !== word.hintEmojiOrSvg).map(asOption),
      2, rng, similarity,
    ),
    answerId: word.id,
    answer: { speech, syllables: word.syllables, emoji: word.hintEmojiOrSvg },
  }
}

/** Miesza elementy tak, by nie leżały od razu w poprawnej kolejności. */
function scramblePieces(texts: readonly string[], orders: readonly (readonly string[])[], rng: Rng) {
  const solved = (list: readonly string[]) => orders.some((o) => o.every((text, i) => list[i] === text))
  let mixed = shuffle(texts, rng)
  // Limit prób, bo „ma-ma” nie ma innej kolejności, a niektóre zdania dopuszczają prawie każdą.
  for (let attempt = 0; attempt < 50 && solved(mixed); attempt += 1) mixed = shuffle(texts, rng)
  return mixed.map((text, i) => ({ id: `piece-${i}`, text }))
}

export function buildWordTask(word: Word, pool: readonly Word[], rng: Rng): BuildTask {
  const own = new Set(word.syllables.map(soundKey))
  const extra =
    word.level === 1
      ? []
      : shuffle(pool.flatMap((w) => w.syllables), rng).filter((s) => !own.has(soundKey(s))).slice(0, 1)
  const orders = [word.syllables]
  return {
    kind: 'build', id: word.id, activity: 'build', unit: 'syllable', emoji: word.hintEmojiOrSvg,
    pieces: scramblePieces([...word.syllables, ...extra], orders, rng),
    acceptedOrders: orders,
    answer: { kind: 'word', text: word.word },
  }
}

export function scrambleTask(sentence: Sentence, rng: Rng): BuildTask {
  const base = sentenceWords(sentence)
  const orders = [base, ...sentence.alternativeOrders]
  return {
    kind: 'build', id: sentence.id, activity: 'scramble', unit: 'word', emoji: sentence.hintEmojiOrSvg,
    pieces: scramblePieces(base, orders, rng),
    acceptedOrders: orders,
    answer: { kind: 'sentence', text: base.join(' ') },
  }
}

const readTask = (sentence: Sentence): ReadTask => ({
  kind: 'read', id: sentence.id, activity: 'read', sentence,
})

export function createRound(
  { activity, tier }: ActivityStep, content: Content, rng: Rng, size = ROUND_SIZE,
): Task[] {
  const pick = <T,>(items: readonly T[]) => shuffle(items, rng).slice(0, size)
  const letters = content.letters.filter((l) => l.tier === tier)
  const syllables = content.syllables.filter((s) => s.tier === tier)
  const words = content.words.filter((w) => w.level === tier)
  const sentences = content.sentences.filter((s) => s.level === tier)

  switch (activity) {
    case 'letters':
      return pick(letters).map((l) => letterTask(l, letters, rng))
    case 'join':
    case 'syllables':
      return pick(syllables).map((s) => syllableTask(activity, s, syllables, rng))
    case 'build':
      return pick(words.filter((w) => w.syllables.length > 1)).map((w) => buildWordTask(w, words, rng))
    case 'picture':
    case 'listen':
      return pick(words).map((w) => wordTask(activity, w, words, rng))
    case 'read':
      return pick(sentences).map(readTask)
    case 'scramble':
      return pick(sentences).map((s) => scrambleTask(s, rng))
  }
}
