import { useParams } from 'react-router-dom'
import { ButtonLink } from '../components/ui/Button'
import SmartLink from '../components/ui/SmartLink'
import { findAnnouncement, hasExpired, type Announcement } from '../content/announcements'
import { formatDate } from '../lib/dates'
import { usePageMeta } from '../lib/usePageMeta'
import NotFound from './NotFound'

const backLink = <SmartLink to="/announcements" className="inline-flex min-h-12 items-center text-link">All announcements</SmartLink>

function Notice({ item }: { item: Announcement }) {
  usePageMeta(item.title, item.summary)
  const expired = hasExpired(item)
  const facts = [
    { label: 'When', value: item.when },
    { label: 'Where', value: item.where },
    { label: 'Posted', value: formatDate(item.posted) },
  ].filter(fact => fact.value)

  return (
    <article className="mx-auto max-w-[52rem] px-5 below-nav pb-20 md:pb-28">
      {backLink}
      <h1 className="mt-6 text-3xl">{item.title}</h1>
      <p className="mt-6 text-lg text-muted">{item.summary}</p>
      <dl className="mt-10 grid gap-5 rounded-card bg-surface p-6 sm:grid-cols-3 md:p-8">
        {facts.map(fact => (
          <div key={fact.label}>
            <dt className="text-sm">{fact.label}</dt>
            <dd className="font-bold">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 space-y-6 text-lg">
        {expired && <p className="border-l-4 border-accent pl-4 font-bold">This has now passed. We keep it here for reference.</p>}
          {item.body.filter(section => !(expired && section.whileOpen)).map((section, index) => (
            <section key={section.heading ?? index}>
              {section.heading && <h2 className="mb-2 text-xl">{section.heading}</h2>}
              {section.text && <p>{section.text}</p>}
              {section.items && <ul className="list-disc space-y-2 pl-6">{section.items.map(entry => <li key={entry}>{entry}</li>)}</ul>}
            </section>
          ))}
          {!expired && (item.link || item.contact) && (
            <div className="flex flex-wrap gap-3 pt-2 text-base">
              {item.link && <ButtonLink to={item.link.to}>{item.link.label}</ButtonLink>}
              {item.contact && <ButtonLink to={`mailto:${item.contact}`} variant="secondary">Email us about this</ButtonLink>}
            </div>
          )}
      </div>
    </article>
  )
}

export default function AnnouncementDetail() {
  const { id } = useParams()
  const item = findAnnouncement(id)
  return item ? <Notice item={item} /> : <NotFound />
}
