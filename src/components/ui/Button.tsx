import type { ButtonHTMLAttributes } from 'react'
import { Icon, type IconName } from './Icon'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'plain'; icon?: IconName }

export function Button({ variant = 'plain', icon, className = '', children, ...rest }: Props) {
  const look =
    variant === 'primary'
      ? 'bg-accent text-on-accent font-bold'
      : 'bg-card text-ink border-2 border-line'
  return (
    <button type="button" {...rest}
      className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-5 py-2 text-xl shadow-tile transition-transform active:translate-y-0.5 disabled:opacity-60 ${look} ${className}`}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  )
}

/** Wyjście do Polany, wspólnej strony z grami. Tylko na ekranie startowym. */
export function PolanaLink() {
  return (
    <a href="https://kezman9.github.io/" aria-label="Wróć do Polany" title="Wróć do Polany"
      className="grid size-14 shrink-0 place-items-center self-start rounded-2xl border-2 border-line bg-card text-ink shadow-tile active:translate-y-0.5">
      <Icon name="home" />
    </a>
  )
}

export function IconButton({ icon, label, className = '', ...rest }: Props & { icon: IconName; label: string }) {
  return (
    <button type="button" aria-label={label} title={label} {...rest}
      className={`grid size-14 shrink-0 place-items-center rounded-2xl border-2 border-line bg-card text-ink shadow-tile active:translate-y-0.5 ${className}`}>
      <Icon name={icon} />
    </button>
  )
}
