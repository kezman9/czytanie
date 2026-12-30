import { useReading, useSpeech } from '../../hooks'

/** Sylaby do odsłuchu, a w trybie głoskowym także pojedyncze głoski. */
export function SyllableBreakdown({ syllables }: { syllables: readonly string[] }) {
  const { listen, active } = useSpeech()
  const { format, phonemeMode, splitPhonemes, isVowel } = useReading()
  const isSpoken = (text: string, index: number) =>
    active?.item.kind === 'syllable' && active.item.text === text && (active.total === 1 || active.index === index)

  return (
    <div className="flex flex-wrap items-start justify-center gap-2" role="group" aria-label="Sylaby">
      {syllables.map((syllable, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <button type="button" onClick={() => listen('syllable', syllable)}
            className={`min-h-16 min-w-16 rounded-2xl border-2 px-4 text-3xl font-bold shadow-tile sm:text-4xl ${i % 2 ? 'bg-syl-b' : 'bg-syl-a'} ${isSpoken(syllable, i) ? 'border-accent' : 'border-transparent'}`}>
            {format(syllable)}
          </button>
          {phonemeMode && (
            <div className="flex gap-1" role="group" aria-label="Głoski">
              {splitPhonemes(syllable).map((phoneme, j) => (
                <button key={j} type="button" onClick={() => listen('phoneme', phoneme)}
                  className={`min-h-14 min-w-14 rounded-xl border-2 border-line bg-card px-2 text-2xl ${isVowel(phoneme) ? 'font-bold text-accent' : ''}`}>
                  {format(phoneme)}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
