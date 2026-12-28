import PageTitle from '../components/layout/PageTitle'
import { ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import PhotoNeeded from '../components/ui/PhotoNeeded'
import SmartLink from '../components/ui/SmartLink'
import { leaders, missionsTeam } from '../content/leaders'
import { placeholders } from '../content/placeholders'
import { usePageMeta } from '../lib/usePageMeta'

/** The pastor gets the full width; the others sit side by side below. */
export default function Leadership() {
  usePageMeta('Leadership', 'The pastor, elder and deaconess who serve Nairobi Chapel Embakasi, and how to reach them.')
  return (
    <>
      <PageTitle title="The people who lead us" intro="Email any of them, or come and say hello on a Sunday." />
      <div className="wrap grid gap-5 pb-20 md:grid-cols-2 md:pb-28">
        {leaders.map((leader, index) => (
          <article key={leader.name} className={`overflow-hidden rounded-card bg-surface ${index === 0 ? 'md:col-span-2 md:grid md:grid-cols-[2fr_3fr]' : ''}`}>
            <PhotoNeeded label={placeholders.portrait(leader.name)} className={index === 0 ? 'aspect-[4/3] w-full md:aspect-auto md:min-h-[24rem]' : 'aspect-[2/1] w-full'} />
            <div className="p-6 md:p-10">
              <h2 className="text-2xl">{leader.name}</h2>
              <p className="mt-3 text-lg text-muted">{leader.role}</p>
              <div className="mt-6 max-w-[56ch] space-y-4">
                {leader.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <SmartLink to={`mailto:${leader.email}`} className="mt-4 inline-flex min-h-12 items-center gap-3 break-all text-link"><Icon name="mail" />{leader.email}</SmartLink>
            </div>
          </article>
        ))}
      </div>
      <section className="bg-brand text-white">
        <div className="wrap grid items-start gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1fr]">
          <h2 className="text-3xl">Missions team</h2>
          <div>
            <p className="max-w-[56ch] text-lg">{missionsTeam.text}</p>
            <ButtonLink to={`mailto:${missionsTeam.email}`} className="mt-7">Email the team</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
