import { useState } from 'react'
import { NAME_MAX_LENGTH } from '../../hooks'
import type { CatColor } from '../../types'
import { Button } from './Button'
import { Cat, catNames } from './Cat'

interface Props {
  initial?: { name: string; catColor: CatColor }
  submitLabel: string
  onSubmit(name: string, catColor: CatColor): void
  onCancel?(): void
}

export function ProfileForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? '')
  const [color, setColor] = useState<CatColor>(initial?.catColor ?? 'ginger')
  const trimmed = name.trim()
  return (
    <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); if (trimmed) onSubmit(trimmed, color) }}>
      <label className="flex flex-col gap-2 text-lg">
        Imię lub pseudonim
        <input value={name} maxLength={NAME_MAX_LENGTH} autoComplete="off" onChange={(e) => setName(e.target.value)}
          className="min-h-14 w-full rounded-2xl border-2 border-line bg-card px-4 text-2xl" />
      </label>
      <fieldset>
        <legend className="mb-2 text-lg">Twój kot</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
          {(Object.keys(catNames) as CatColor[]).map((c) => (
            <button key={c} type="button" aria-label={catNames[c]} aria-pressed={c === color} onClick={() => setColor(c)}
              className={`grid min-h-16 place-items-center rounded-2xl border-4 bg-page p-1 ${c === color ? 'border-accent' : 'border-transparent'}`}>
              <Cat color={c} happy={c === color} className="w-full max-w-24" />
            </button>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="primary" disabled={!trimmed}>{submitLabel}</Button>
        {onCancel && <Button onClick={onCancel}>Anuluj</Button>}
      </div>
    </form>
  )
}
