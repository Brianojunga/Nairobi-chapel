import { ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Photo from '../components/ui/Photo'
import RisingText from '../components/ui/RisingText'
import SmartLink from '../components/ui/SmartLink'
import { ministries, ministrySlug, type Ministry } from '../content/ministries'
import { messageUrl } from '../lib/messages'
import { usePageMeta } from '../lib/usePageMeta'

/** Tiles take these colours in turn. */
const tileColours = ['bg-surface', 'bg-deep text-on-deep', 'bg-surface', 'bg-brand text-white']

function Tile({ ministry, colour }: { ministry: Ministry; colour: string }) {
  return (
    <section id={ministrySlug(ministry)} className={`grid overflow-hidden rounded-card ${colour} ${ministry.photo ? 'md:col-span-2 md:grid-cols-2' : ''}`}>
      {ministry.photo && <Photo photo={ministry.photo} sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[3/2] size-full md:aspect-auto" />}
      <div className="flex flex-col p-6 md:min-h-80 md:p-9">
        <h2 className="text-2xl">{ministry.name}</h2>
        <p className="mt-3 text-lg font-bold">{ministry.meets}</p>
        <p className="mt-4 max-w-[46ch] text-lg">{ministry.description}</p>
        <p className="mt-3 max-w-[46ch]">{ministry.activities}.</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-8">
          <p>Led by {ministry.leader}</p>
          <SmartLink
            to={messageUrl('whatsapp', `${ministry.name} ministry`, `Hello, I would like to know more about the ${ministry.name} ministry at Nairobi Chapel Embakasi.`)}
            className="inline-flex min-h-12 items-center gap-2 font-bold underline decoration-2 underline-offset-4 hover:no-underline"
          >
            <Icon name="whatsapp" />Ask to join<span className="sr-only"> the {ministry.name} ministry</span>
          </SmartLink>
        </div>
      </div>
    </section>
  )
}

export default function Ministries() {
  usePageMeta('Ministries', 'Worship, children, youth, discipleship, men, women and outreach at Nairobi Chapel Embakasi: when each one meets and who leads it.')
  return (
    <div className="wrap below-nav pb-16 md:pb-24">
      <div className="grid grid-flow-dense gap-4 md:grid-cols-2 lg:gap-5">
        <div className="flex flex-col justify-end py-6 md:min-h-80 md:pr-10">
          <h1 className="text-3xl"><RisingText text="Seven ways to belong" /></h1>
          <p className="mt-6 max-w-[40ch] text-lg text-muted">Pick the one that suits your week. Each says when it meets and who leads it.</p>
          <nav aria-label="Ministries on this page" className="mt-6 flex flex-wrap gap-2">
            {ministries.map(ministry => (
              <a key={ministry.name} href={`#${ministrySlug(ministry)}`} className="inline-flex min-h-11 items-center rounded-control bg-surface px-4 text-sm font-semibold hover:bg-ink hover:text-paper">{ministry.name}</a>
            ))}
          </nav>
        </div>
        {ministries.map((ministry, index) => <Tile key={ministry.name} ministry={ministry} colour={tileColours[index % tileColours.length]} />)}
        <section className="flex flex-col items-start justify-end rounded-card bg-night p-6 text-white md:min-h-80 md:p-9">
          <h2 className="text-2xl">Not sure which one? Come on Sunday and ask us.</h2>
          <ButtonLink to="/contact" className="mt-6">Plan a visit</ButtonLink>
        </section>
      </div>
    </div>
  )
}
