import { useState } from 'react'
import EventList from '../components/EventList'
import RisingText from '../components/ui/RisingText'
import SmartLink from '../components/ui/SmartLink'
import { pastEvents, regularWeek, upcomingEvents } from '../content/events'
import { weekdays } from '../content/ministries'
import { links } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'

const groups = ['Everyone', 'Youth', 'Women', 'Men', 'Outreach']

/** A planner of the regular week: seven columns on a wide screen, only the busy days on a phone. */
function WeekPlanner() {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'Africa/Nairobi' })
  return (
    <ol className="grid gap-3 lg:grid-cols-7">
      {weekdays.map(day => {
        const gatherings = regularWeek.filter(item => item.day === day)
        return (
          <li key={day} className={`rounded-control p-4 lg:min-h-72 ${gatherings.length === 0 ? 'hidden bg-white/15 lg:block' : 'bg-white text-black'} ${day === today ? 'outline-4 -outline-offset-4 outline-accent' : ''}`}>
            <h2 className="text-xl">{day}</h2>
            {day === today && <p className="text-sm font-bold">Today</p>}
            <ul>
              {gatherings.map(item => (
                <li key={item.title} className="mt-4 border-l-4 border-accent pl-3">
                  <p className="font-bold">{item.time}</p>
                  <p>{item.title}</p>
                  {item.note && <p className="text-sm">{item.note}</p>}
                </li>
              ))}
            </ul>
          </li>
        )
      })}
    </ol>
  )
}

export default function Events() {
  usePageMeta('Events', 'What is on at Nairobi Chapel Embakasi each week, and what is coming up.')
  const [group, setGroup] = useState(groups[0])
  const inGroup = (event: { group: string }) => group === groups[0] || event.group === group
  const upcoming = upcomingEvents().filter(inGroup)
  const past = pastEvents().filter(inGroup)

  return (
    <>
      <section className="bg-brand text-white">
        <div className="wrap below-nav pb-14 md:pb-20">
          <h1 className="text-4xl"><RisingText text="Our week" /></h1>
          <p className="mt-5 mb-10 max-w-[44ch] text-lg">What happens here in a normal week, from Sunday to Saturday.</p>
          <WeekPlanner />
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <fieldset className="lg:sticky lg:top-32 lg:self-start">
          <legend className="text-xl font-medium">Show events for</legend>
          <div className="mt-4 flex flex-wrap gap-2 lg:flex-col">
            {groups.map(name => (
              <label key={name} className="inline-flex min-h-12 cursor-pointer items-center rounded-control bg-surface px-5 has-checked:bg-deep has-checked:font-bold has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
                <input type="radio" name="group" value={name} checked={group === name} onChange={() => setGroup(name)} className="sr-only" />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <h2 className="mb-6 text-3xl">Coming up</h2>
          {upcoming.length > 0 ? <EventList events={upcoming} /> : (
            <p className="max-w-[60ch] text-lg">
              No dates are set right now. Follow us on <SmartLink to={links.instagram} className="text-link">Instagram</SmartLink> to hear about new ones.
            </p>
          )}
          {past.length > 0 && (
            <details className="group mt-12 rounded-card bg-surface px-5 md:px-8">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-card text-xl font-medium">
                Past events ({past.length})
                <span aria-hidden="true" className="text-base underline decoration-2 underline-offset-4 group-open:hidden">Show</span>
                <span aria-hidden="true" className="hidden text-base underline decoration-2 underline-offset-4 group-open:inline">Hide</span>
              </summary>
              <div className="pb-8"><EventList events={past} /></div>
            </details>
          )}
        </div>
      </section>
    </>
  )
}
