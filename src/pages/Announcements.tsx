import RisingText from '../components/ui/RisingText'
import SmartLink from '../components/ui/SmartLink'
import { currentAnnouncements, pastAnnouncements } from '../content/announcements'
import { formatDate } from '../lib/dates'
import { usePageMeta } from '../lib/usePageMeta'

/** A noticeboard: live notices as cards, old ones as a plain list. */
export default function Announcements() {
  usePageMeta('Announcements', 'Notices from Nairobi Chapel Embakasi.')
  const past = pastAnnouncements()
  return (
    <>
      <section>
        <div className="wrap below-nav pb-14">
          <h1 className="text-3xl"><RisingText text="Noticeboard" /></h1>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {currentAnnouncements().map(item => (
              <li key={item.id} className="grid">
                <SmartLink to={`/announcements/${item.id}`} className="group flex flex-col rounded-card bg-surface p-7 md:min-h-60">
                  <h2 className="text-2xl decoration-2 underline-offset-4 group-hover:underline">{item.title}</h2>
                  <p className="mt-4 text-lg">{item.summary}</p>
                  <time dateTime={item.posted} className="mt-auto pt-6 text-sm">Posted {formatDate(item.posted)}</time>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {past.length > 0 && (
        <section className="wrap py-16 md:py-24">
          <h2 className="text-2xl">Earlier notices</h2>
          <ul className="mt-6 columns-1 gap-12 md:columns-2">
            {past.map(item => (
              <li key={item.id} className="break-inside-avoid border-b border-rule">
                <SmartLink to={`/announcements/${item.id}`} className="group block py-5">
                  <h3 className="text-xl decoration-2 underline-offset-4 group-hover:underline">{item.title}</h3>
                  <time dateTime={item.posted} className="mt-1 block text-muted">{formatDate(item.posted)}</time>
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
