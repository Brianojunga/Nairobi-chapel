import { useState } from 'react'
import PlayButton from '../components/player/PlayButton'
import SermonDetails from '../components/player/SermonDetails'
import SermonRows from '../components/SermonRows'
import { Button } from '../components/ui/Button'
import { SelectField, TextField } from '../components/ui/Field'
import Photo from '../components/ui/Photo'
import RisingText from '../components/ui/RisingText'
import { photos } from '../content/photos'
import { links } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'
import { useSermons } from '../lib/useSermons'

const pageSize = 12
const noFilters = { search: '', year: '' }

/** Built like a listening app: dark throughout, the newest sermon first, then the library. */
export default function Sermons() {
  usePageMeta('Sermons', 'Listen to Sunday sermons from Nairobi Chapel Embakasi, on the site or on Spotify.')
  const { sermons, status } = useSermons()
  const [filters, setFilters] = useState(noFilters)
  const [shown, setShown] = useState(pageSize)
  const update = (change: Partial<typeof noFilters>) => {
    setFilters(current => ({ ...current, ...change }))
    setShown(pageSize)
  }

  const latest = sermons[0]
  const years = [...new Set(sermons.map(sermon => sermon.date.slice(0, 4)))]
  const query = filters.search.trim().toLowerCase()
  const results = sermons.filter(sermon => `${sermon.title} ${sermon.speaker}`.toLowerCase().includes(query) && sermon.date.startsWith(filters.year))

  return (
    <div className="dark bg-night text-white">
      <section aria-labelledby="latest" className="wrap below-nav grid items-center gap-8 pb-12 md:grid-cols-2 md:gap-14 md:pb-16">
        <Photo photo={photos.row} priority sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[3/2] w-full rounded-card" />
        <div>
          <h1 className="text-sm font-bold text-accent"><RisingText text="Latest sermon" /></h1>
          <h2 id="latest" className="mt-4 text-3xl">{latest.title}</h2>
          <SermonDetails sermon={latest} className="mt-3 text-on-deep-muted" />
          <div className="mt-6 flex items-center gap-5">
            <PlayButton sermon={latest} large />
            <p className="max-w-[30ch] text-on-deep-muted">Press play and keep browsing. The sermon carries on while you look around.</p>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 pt-8 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <search className="grid gap-4 rounded-card bg-white/8 p-5 md:grid-cols-[2fr_1fr] md:p-7">
            <TextField name="search" label="Find a sermon by title or speaker" type="search" value={filters.search} onChange={event => update({ search: event.target.value })} />
            <SelectField name="year" label="Year" value={filters.year} onChange={event => update({ year: event.target.value })}>
              <option value="">All years</option>
              {years.map(year => <option key={year}>{year}</option>)}
            </SelectField>
          </search>
          <p role="status" className="mt-8 mb-4 text-on-deep-muted">
            {status === 'loading' && 'Loading every sermon…'}
            {status === 'failed' && `We couldn't load the full list, so here are the most recent ${results.length}.`}
            {status === 'ready' && (results.length === 1 ? '1 sermon' : `${results.length} sermons`)}
          </p>
          {results.length > 0 ? <SermonRows sermons={results.slice(0, shown)} /> : (
            <div className="py-6">
              <p className="text-lg">Nothing matches that. Try a shorter word or a different year.</p>
              <Button variant="onDark" className="mt-5" onClick={() => update(noFilters)}>Show all sermons</Button>
            </div>
          )}
          {results.length > shown && <Button variant="onDark" className="mt-8" onClick={() => setShown(count => count + pageSize)}>Show more sermons</Button>}
        </div>
        <aside className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <h2 className="text-xl">Prefer Spotify?</h2>
          <p className="mt-3 mb-6 text-on-deep-muted">It's the same podcast. Play it here, or follow it in the app to hear when a new one is out.</p>
          <iframe title="Nairobi Chapel Embakasi on Spotify" src={links.spotifyEmbed} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen" className="h-[352px] w-full rounded-xl bg-white/8" />
        </aside>
      </section>
    </div>
  )
}
