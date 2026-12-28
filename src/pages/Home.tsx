import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, useState, type CSSProperties } from 'react'
import EventList from '../components/EventList'
import HeroSlides from '../components/HeroSlides'
import PlayButton from '../components/player/PlayButton'
import SermonDetails from '../components/player/SermonDetails'
import SermonCard from '../components/SermonCard'
import Story from '../components/Story'
import VerseStack from '../components/VerseStack'
import VisitMap from '../components/VisitMap'
import ArrowLink from '../components/ui/ArrowLink'
import { ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Photo from '../components/ui/Photo'
import SmartLink from '../components/ui/SmartLink'
import { priorities } from '../content/about'
import { upcomingEvents, weeklyEvents } from '../content/events'
import { ministries, ministrySlug } from '../content/ministries'
import { photos } from '../content/photos'
import { firstVisit, links, site } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'
import { useSermons } from '../lib/useSermons'

const heroPhotos = [photos.clapping, photos.singersStage, photos.singer, photos.handRaised]

/** The photos and the day's verses carry it. The page heading is there for screen readers and search engines. */
function Hero() {
  return (
    <section className="relative isolate flex h-[88svh] max-h-[80rem] min-h-[34rem] flex-col justify-end overflow-x-clip bg-night text-white">
      <h1 className="sr-only">{site.name}, a church in Embakasi, Nairobi</h1>
      <div className="wrap pb-24 md:pb-28">
        <HeroSlides photos={heroPhotos} />
        <div className="mt-6 flex gap-2 max-lg:justify-center sm:gap-3">
          <ButtonLink to="/contact" className="flex-1 sm:flex-none">Plan a visit</ButtonLink>
          <ButtonLink to={links.directions} variant="onDark" className="flex-1 sm:flex-none">Get directions</ButtonLink>
        </div>
      </div>
    </section>
  )
}

/** One quiet panel across the edge of the hero: when we meet, and what to listen to. */
function ThisWeek() {
  const latest = useSermons().sermons[0]
  return (
    <section aria-label="This week" className="wrap relative z-10 -mt-14">
      <div className="grid divide-y divide-rule rounded-card max-lg:text-center bg-surface shadow-xl shadow-night/8 md:grid-cols-2 md:divide-x md:divide-y-0 md:max-lg:[&>:nth-child(2)]:border-r-0 lg:grid-cols-[1fr_1fr_1.5fr]">
        {weeklyEvents.map(event => (
          <div key={event.id} className="p-6 lg:p-8">
            <h2 className="text-sm text-muted">{event.title}</h2>
            <p className="mt-2 text-2xl font-medium">{event.day.replace('Every ', '')}, {event.time}</p>
            <p className="mt-1 text-sm text-muted">{event.place}</p>
          </div>
        ))}
        <div className="flex items-center gap-5 p-6 max-lg:flex-col md:col-span-2 md:border-t md:border-rule lg:col-span-1 lg:border-t-0 lg:p-8">
          <PlayButton sermon={latest} />
          <div>
            <h2 className="text-sm text-muted">Latest sermon</h2>
            <p className="mt-1 text-xl font-medium">{latest.title}</p>
            <SermonDetails sermon={latest} className="mt-1 text-sm text-muted" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Only numbers we can count: the podcast feed and the ministries on this site. */
function Facts() {
  const { sermons, status } = useSermons()
  const counted = status === 'ready'
  const facts = [
    { value: counted ? String(sermons.length) : null, label: 'sermons you can play here' },
    { value: counted ? sermons[sermons.length - 1].date.slice(0, 4) : null, label: 'the year of our first recorded sermon' },
    { value: String(ministries.length), label: 'ministries meeting through the month' },
  ]
  if (status === 'failed') return null
  return (
    <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-rule pt-6">
      {facts.map(fact => (
        <div key={fact.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-muted">{fact.label}</dt>
          <dd className="text-2xl font-medium text-brand">{fact.value ?? <span className="text-rule">···</span>}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Two wide cards, then three. On phones they pile up: each stops under the nav and the next slides over it. */
const priorityCards = ['bg-deep text-white lg:col-span-3', 'bg-accent text-black lg:col-span-3', 'bg-surface lg:col-span-2', 'bg-surface lg:col-span-2', 'bg-black text-white md:max-lg:col-span-2 lg:col-span-2']

function Priorities() {
  return (
    <section className="wrap pb-14 md:pb-16">
      <h2 className="lift text-3xl max-lg:text-center">Our priorities</h2>
      <ol className="mt-10 flex list-none flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        {priorities.map((priority, index) => (
          <li
            key={priority.name}
            style={{ '--pile-offset': `${index * 0.75}rem` } as CSSProperties}
            className={`flex flex-col rounded-card p-7 max-md:sticky max-md:top-[calc(6rem+var(--pile-offset))] max-md:min-h-[55svh] max-md:justify-center max-lg:text-center max-md:shadow-[0_-4px_24px] max-md:shadow-black/15 lg:min-h-60 lg:p-9 ${priorityCards[index]}`}
          >
            <span aria-hidden="true" className="text-3xl font-medium">{index + 1}</span>
            <h3 className="mt-6 text-2xl lg:mt-10">{priority.name}</h3>
            <p className="mt-3 max-w-[48ch] max-lg:mx-auto">{priority.meaning}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const listening = [photos.manListening, photos.laptop, photos.rowListening]

function RecentSermons() {
  const { sermons } = useSermons()
  return (
    <section className="bg-night text-white">
      <div className="py-14 md:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 max-lg:flex-col max-lg:items-center max-lg:text-center">
            <h2 className="lift text-3xl">Our sermons</h2>
            <p className="max-w-[36ch] text-lg text-on-deep-muted">Faith at work, hard relationships, tiredness, doubt. Press play and keep browsing.</p>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {sermons.slice(1, 4).map((sermon, index) => (
              <div key={sermon.audio} className={index === 2 ? 'sm:hidden lg:block' : ''}><SermonCard sermon={sermon} photo={listening[index]} /></div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink to="/sermons">Browse all sermons</ButtonLink>
            <ButtonLink to={links.spotify} variant="onDark"><Icon name="spotify" />Follow on Spotify</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Pointing at a ministry, or tabbing to it, brings up its photo. */
function MinistryList() {
  const [active, setActive] = useState(ministries[0])
  const photo = active.photo ?? photos.welcome
  return (
    <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
      <div className="relative hidden lg:col-span-5 lg:block">
        <Photo key={photo.file} photo={photo} sizes="40vw" className="sticky top-32 aspect-[4/5] w-full animate-settle rounded-card" />
      </div>
      <div className="lg:col-span-7">
        <h2 className="lift text-3xl max-lg:text-center">Meet people during the week</h2>
        <ul className="mt-10 border-t border-rule">
          {ministries.map(ministry => (
            <li key={ministry.name} className="border-b border-rule">
              <SmartLink
                to={`/ministries#${ministrySlug(ministry)}`}
                onFocus={() => setActive(ministry)}
                onMouseEnter={() => setActive(ministry)}
                className="group flex items-center justify-between gap-6 py-3 max-md:justify-center max-md:text-center transition-[padding,color] duration-300 hover:pl-3 hover:text-brand"
              >
                <span className="md:flex md:flex-1 md:items-baseline md:justify-between md:gap-6">
                  <span className="block text-xl font-medium">{ministry.name}</span>
                  <span className="text-sm text-muted">{ministry.meets}</span>
                </span>
                <Icon name="arrow" className="size-5 max-md:hidden" />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Verse() {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-white">
      <Photo photo={photos.seated} sizes="100vw" className="absolute inset-0 -z-20 size-full" />
      <div className="absolute inset-0 -z-10 bg-deep/85" />
      <blockquote className="wrap py-20 text-center md:py-28">
        <p className="lift mx-auto max-w-[34ch] text-2xl md:text-3xl font-medium text-balance">The least of you will become a thousand, the smallest a mighty nation. I am the LORD; in its time I will do this swiftly.</p>
        <footer className="mt-6 text-lg">Isaiah 60:22, NIV</footer>
      </blockquote>
    </section>
  )
}

const strip = [photos.praising, photos.capSinger, photos.speakerStanding, photos.musicStand, photos.teaching, photos.speakerSeated]

/** Slides sideways as the page scrolls. It never moves by itself. */
function PhotoStrip() {
  const section = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-45%'])
  return (
    <section ref={section} aria-labelledby="photos" className="overflow-hidden pt-20 md:pt-28">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6 max-lg:flex-col max-lg:items-center max-lg:text-center">
        <h2 id="photos" className="lift text-3xl">What a Sunday looks like</h2>
        <ArrowLink to="/gallery">See more photos</ArrowLink>
      </div>
      <motion.div style={{ x: still ? 0 : x }} className="flex w-max gap-3 pl-5 md:gap-5 md:pl-10">
        {strip.map(photo => <Photo key={photo.file} photo={photo} sizes="(min-width: 768px) 30rem, 75vw" className="aspect-[3/2] w-[75vw] max-w-[30rem] rounded-card" />)}
      </motion.div>
    </section>
  )
}

function ComingUp() {
  const upcoming = upcomingEvents().slice(0, 3)
  if (upcoming.length === 0) return null
  return (
    <section className="wrap pt-20 md:pt-28">
      <h2 className="mb-10 text-3xl max-lg:text-center">Coming up in Embakasi</h2>
      <EventList events={upcoming} />
    </section>
  )
}

function Questions() {
  return (
    <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="lift text-3xl max-lg:text-center">Questions before your first visit</h2>
        <VerseStack className="mt-14 ml-4 hidden aspect-[3/2] w-[82%] lg:block" />
      </div>
      <div className="grid content-start gap-3 lg:col-span-6 lg:col-start-7">
        {firstVisit.map(item => (
          <details key={item.question} name="first-visit" className="group rounded-control bg-surface px-5">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 rounded-control py-4 text-xl font-medium">
              {item.question}
              <Icon name="plus" className="size-6 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-[56ch] pb-6 text-lg">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function LastInvitation() {
  return (
    <section className="bg-surface">
      <div className="wrap grid items-center gap-10 py-16 max-lg:text-center md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl">Come this Sunday at {site.service.time}</h2>
          <p className="mt-3 max-w-[56ch] text-muted max-lg:mx-auto">You don't need to register or bring anything. If you'd rather ask something first, the office is open {site.officeHours[0].replace(', ', ' from ')}.</p>
          <div className="mt-7 flex gap-2 max-lg:justify-center sm:gap-3">
            <ButtonLink to={links.directions} className="flex-1 sm:flex-none">Get directions</ButtonLink>
            <ButtonLink to={links.whatsapp} variant="secondary" className="flex-1 sm:flex-none"><Icon name="whatsapp" />Ask us</ButtonLink>
          </div>
        </div>
        <VisitMap />
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta(site.name, `A church in Embakasi, Nairobi. Sunday service at ${site.service.time}, ${site.venue}, off Airport North Road. Directions, sermons, events and giving.`)
  return (
    <>
      <Hero />
      <ThisWeek />
      <Story heading="Our story">
        <Facts />
        <div className="mt-6"><ArrowLink to="/about">More about us and what we believe</ArrowLink></div>
      </Story>
      <Priorities />
      <RecentSermons />
      <MinistryList />
      <Verse />
      <PhotoStrip />
      <ComingUp />
      <Questions />
      <LastInvitation />
    </>
  )
}
