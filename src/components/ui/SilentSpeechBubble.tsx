import { useReading, useSpeech } from '../../hooks'
import { Icon } from './Icon'

/** Zastępuje dźwięk, gdy urządzenie nie ma polskiego głosu. */
export function SilentSpeechBubble() {
  const { active } = useSpeech()
  const { format } = useReading()
  if (!active || active.audible) return null
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 top-20 z-50 mx-auto flex w-fit max-w-full animate-arrive items-center gap-3 rounded-3xl border-2 border-accent bg-card px-6 py-3 text-3xl font-bold shadow-tile">
      <Icon name="muted" className="size-8 text-muted" />
      {format(active.item.text)}
    </div>
  )
}
