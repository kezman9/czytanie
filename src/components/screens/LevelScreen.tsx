import { navigate, useCatalog } from '../../hooks'
import { Star } from '../ui/Icon'
import { Page } from '../ui/Page'

export function LevelScreen({ levelId }: { levelId: number }) {
  const { levels, activities, starsFor, recommended } = useCatalog()
  const level = levels.find((l) => l.id === levelId)!
  return (
    <Page title={level.title} back="/">
      <main className="grid gap-5">
        {activities.filter((a) => a.level === levelId).map((activity) => (
          <section key={activity.id} className="rounded-3xl bg-card p-5 shadow-tile">
            <h2 className="text-2xl font-bold">{activity.title}</h2>
            <p className="mb-4 text-lg text-muted">{activity.description}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {activity.tiers.map(({ tier, label }) => {
                const stars = starsFor({ activity: activity.id, tier })
                const suggested = recommended.activity === activity.id && recommended.tier === tier
                return (
                  <button key={tier} type="button" onClick={() => navigate(`/gra/${activity.id}/${tier}`)}
                    className={`flex min-h-16 items-center justify-between gap-3 rounded-2xl border-4 bg-page px-4 text-lg font-bold active:translate-y-0.5 ${suggested ? 'border-accent' : 'border-transparent'}`}>
                    <span className="text-left">{label}{suggested && <span className="block text-sm font-normal">Kot poleca</span>}</span>
                    <span className="flex items-center gap-1" aria-label={`Gwiazdki: ${stars}`}>
                      <Star filled={stars > 0} />{stars > 0 && stars}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </main>
    </Page>
  )
}
