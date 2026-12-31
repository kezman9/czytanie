import { findActivity, navigate, useApp, useCatalog } from '../../hooks'
import { Button, IconButton, PolanaLink } from '../ui/Button'
import { Cat } from '../ui/Cat'
import { Star } from '../ui/Icon'

const samples = { 1: 'M + A', 2: 'MA · MA', 3: 'KOT', 4: 'Ala ma kota.' } as const

export function HomeScreen() {
  const { profile, selectProfile } = useApp()
  const { levels, stars, recommended } = useCatalog()
  const activity = findActivity(recommended.activity)
  const tier = activity.tiers.find((t) => t.tier === recommended.tier)!
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-6 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
      <header className="flex items-center gap-3 max-[27rem]:gap-2">
        <PolanaLink />
        <p className="mr-auto flex min-w-0 items-center gap-2 text-2xl font-bold" aria-label={`Gwiazdki: ${stars}`}>
          <Star className="size-9" /> {stars}
        </p>
        <Button icon="sticker" className="max-sm:size-14 max-sm:px-0" onClick={() => navigate('/naklejki')}>
          <span className="max-sm:sr-only">Naklejki</span>
        </Button>
        <IconButton icon="people" label="Zmień dziecko" onClick={() => selectProfile(null)} />
        <IconButton icon="settings" label="Ustawienia" onClick={() => navigate('/ustawienia')} />
      </header>
      <main className="grid flex-1 content-center gap-6 landscape:grid-cols-[2fr_3fr] landscape:items-center">
        <section className="flex items-center gap-4 landscape:flex-col landscape:text-center">
          <Cat color={profile!.catColor} className="size-36 sm:size-48" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold break-words sm:text-3xl">Cześć, {profile!.name}!</h1>
            <p className="mt-1 text-lg text-muted">{activity.title}: {tier.label}</p>
            <Button variant="primary" icon="next" className="mt-3 min-h-16 px-7 text-2xl"
              onClick={() => navigate(`/gra/${recommended.activity}/${recommended.tier}`)}>
              Czytamy
            </Button>
          </div>
        </section>
        <nav aria-label="Poziomy" className="grid gap-3 sm:grid-cols-2">
          {levels.map((level) => (
            <button key={level.id} type="button" onClick={() => navigate(`/poziom/${level.id}`)}
              className="flex min-h-24 flex-col justify-center gap-1 rounded-3xl bg-card px-5 py-4 text-left shadow-tile active:translate-y-0.5 sm:min-h-36">
              <span aria-hidden="true" className="text-2xl font-bold text-accent sm:text-3xl">{samples[level.id]}</span>
              <span className="text-xl font-bold">{level.title}</span>
              <span className="text-base text-muted">{level.description}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  )
}
