import ArrowLink from '../components/ui/ArrowLink'
import Photo from '../components/ui/Photo'
import RisingText from '../components/ui/RisingText'
import { beliefs, history, mission, priorities, values, vision } from '../content/about'
import { leaders } from '../content/leaders'
import { photos } from '../content/photos'
import { usePageMeta } from '../lib/usePageMeta'

/** Laid out like a magazine feature: overlapping photos, then long reading columns. Centred on phones and tablets. */
export default function About() {
  usePageMeta('About', 'How Nairobi Chapel Embakasi started, who leads it and what we believe.')
  const [opening, ...rest] = history
  return (
    <div className="max-lg:text-center">
      <section className="wrap grid gap-x-12 below-nav lg:grid-cols-12">
        <h1 className="relative z-10 text-4xl lg:col-span-6 lg:row-start-1 lg:self-end lg:pb-8"><RisingText text="Planted in Embakasi, on purpose" /></h1>
        <Photo photo={photos.pinkShirt} priority sizes="(min-width: 1024px) 40vw, 100vw" className="mt-10 aspect-[4/5] w-full rounded-card lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0" />
        <div className="mt-10 lg:col-span-6 lg:row-start-2 lg:mt-0">
          <p className="text-xl font-medium text-balance">{opening}</p>
          {rest.map(paragraph => <p key={paragraph} className="mt-5 max-w-[60ch] text-lg max-lg:mx-auto">{paragraph}</p>)}
        </div>
      </section>

      <section className="wrap grid items-start gap-6 py-20 md:grid-cols-12 md:py-28">
        <Photo photo={photos.rowNotebook} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[3/2] w-full rounded-card md:col-span-7" />
        <div className="rounded-card bg-brand p-7 text-white md:col-span-6 md:col-start-7 md:-mt-40 md:p-12 lg:col-span-5 lg:col-start-7">
          <h2 className="text-sm font-bold">Our vision</h2>
          <p className="mt-3 text-xl font-medium">{vision}</p>
        </div>
        <div className="rounded-card bg-deep p-7 text-white md:col-span-6 md:col-start-2 md:p-12 lg:col-span-5 lg:-mt-40">
          <h2 className="text-sm font-bold">Our mission</h2>
          <p className="mt-3 text-xl font-medium">{mission}</p>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <h2 className="text-3xl lg:sticky lg:top-32 lg:col-span-4 lg:self-start">Our five priorities</h2>
          <ol className="list-none max-lg:mx-auto max-lg:max-w-3xl lg:col-span-8">
            {priorities.map((priority, index) => (
              <li key={priority.name} className="border-b border-white/20 py-7 first:pt-0 last:border-b-0 lg:grid lg:grid-cols-[5rem_1fr]">
                <span aria-hidden="true" className="text-3xl font-medium text-accent">{index + 1}</span>
                <div>
                  <h3 className="text-2xl max-lg:mt-2">{priority.name}</h3>
                  <p className="mt-2 max-w-[56ch] text-lg text-on-deep-muted max-lg:mx-auto">{priority.meaning}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="text-3xl">What matters to us</h2>
        <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {values.map(value => (
            <div key={value.name}>
              <dt className="text-2xl font-medium text-brand">{value.name}</dt>
              <dd className="mt-3 max-w-[34ch] text-lg max-lg:mx-auto">{value.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="beliefs" className="bg-surface">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <h2 className="text-3xl lg:sticky lg:top-32 lg:col-span-5 lg:self-start">Statement of faith</h2>
          <ol className="list-none max-lg:mx-auto max-lg:max-w-3xl lg:col-span-7">
            {beliefs.map(belief => <li key={belief} className="border-b border-rule py-6 text-xl leading-normal first:pt-0 last:border-b-0">{belief}</li>)}
          </ol>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="text-3xl">Who leads us</h2>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {leaders.map(leader => (
            <li key={leader.name} className="border-t-4 border-brand pt-5">
              <p className="text-xl font-medium">{leader.name}</p>
              <p className="mt-1 text-muted">{leader.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8"><ArrowLink to="/about/leadership">Read about our leaders</ArrowLink></div>
      </section>
    </div>
  )
}
