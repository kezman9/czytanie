import { useCatalog } from '../../hooks'
import { Star } from '../ui/Icon'
import { Page } from '../ui/Page'
import { StickerArt } from '../ui/StickerArt'

export function StickersScreen() {
  const { stickers, ownedStickers, stars } = useCatalog()
  return (
    <Page title="Moje naklejki" back="/" aside={
      <p className="flex items-center gap-2 text-2xl font-bold" aria-label={`Gwiazdki: ${stars}`}><Star className="size-9" /> {stars}</p>
    }>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {stickers.map((s) => {
          const owned = ownedStickers.includes(s.id)
          return (
            <li key={s.id} className="flex flex-col items-center gap-2 rounded-3xl bg-card p-4 text-center text-lg shadow-tile">
              {owned ? (
                <StickerArt id={s.id} className="size-28" />
              ) : (
                <div className="size-28 rounded-full border-4 border-dashed border-line" />
              )}
              {owned ? <strong>{s.title}</strong> : (
                <span className="flex items-center gap-1 text-muted"><Star className="size-6" filled={false} /> {s.stars}</span>
              )}
            </li>
          )
        })}
      </ul>
    </Page>
  )
}
