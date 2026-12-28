import MessageForm from '../components/MessageForm'
import { ButtonLink } from '../components/ui/Button'
import { SelectField, TextArea, TextField } from '../components/ui/Field'
import Icon from '../components/ui/Icon'
import RisingText from '../components/ui/RisingText'
import SmartLink from '../components/ui/SmartLink'
import VisitMap from '../components/VisitMap'
import { firstVisit, links, site } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'

const subjects = ['A question', 'Visiting for the first time', 'Membership', 'Ministries', 'Events', 'Giving', 'Pastoral care', 'Something else']

/** Lists the fields that were filled in, one per line. */
const lines = (data: FormData, fields: [name: string, label: string][]) =>
  fields.flatMap(([name, label]) => {
    const value = String(data.get(name) ?? '').trim()
    return value ? [`${label}: ${value}`] : []
  }).join('\n')

const paragraphs = (...parts: string[]) => parts.filter(Boolean).join('\n\n')

const composeMessage = (data: FormData) =>
  paragraphs(lines(data, [['name', 'Name'], ['phone', 'Phone'], ['subject', 'About']]), String(data.get('message')))

const composePrayer = (data: FormData) =>
  paragraphs(
    data.get('private') ? 'Please keep this private to the pastoral team.' : '',
    lines(data, [['prayer-name', 'Name']]),
    String(data.get('request')),
  )

export default function Contact() {
  usePageMeta('Visit and contact', `Service time, directions and contacts for ${site.name}, ${site.venue}, off Airport North Road.`)
  return (
    <>
      <section className="bg-deep text-white">
        <div className="wrap below-nav grid gap-10 pb-14 md:pb-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl"><RisingText text="Visit us this Sunday" /></h1>
            <p className="mt-8 text-2xl font-medium">{site.service.time}</p>
            <p className="mt-2 text-lg">{site.venue}<br />{site.street}<br />{site.area}</p>
            <div className="mt-8 flex gap-2 sm:gap-3">
              <ButtonLink to={links.directions} className="flex-1 sm:flex-none"><Icon name="pin" />Get directions</ButtonLink>
              <ButtonLink to={site.phone.href} variant="onDark" className="flex-1 sm:flex-none"><Icon name="phone" />Call us</ButtonLink>
            </div>
          </div>
          <VisitMap />
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="text-3xl">Before you come</h2>
        <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {firstVisit.map(item => (
            <div key={item.question}>
              <dt className="text-xl font-medium">{item.question}</dt>
              <dd className="mt-2 text-lg text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid items-start gap-5 pb-20 md:pb-28 lg:grid-cols-[3fr_2fr]">
        <div className="rounded-card bg-surface p-6 md:p-10">
          <h2 className="text-2xl">Send us a message</h2>
          <p className="mt-4 mb-8 max-w-[56ch]">
            The office is open {site.officeHours.join('; ')}. Or email <SmartLink to={`mailto:${site.email}`} className="break-all text-link">{site.email}</SmartLink>.
          </p>
          <MessageForm subject="Message from the website" compose={composeMessage}>
            <div className="grid gap-6 md:grid-cols-2">
              <TextField name="name" label="Your name" autoComplete="name" />
              <TextField name="phone" label="Phone number" type="tel" autoComplete="tel" optional />
            </div>
            <SelectField name="subject" label="What is it about?">
              {subjects.map(subject => <option key={subject}>{subject}</option>)}
            </SelectField>
            <TextArea name="message" label="Your message" />
          </MessageForm>
        </div>
        <div id="prayer" className="dark rounded-card bg-night p-6 text-white md:p-10">
          <h2 className="text-2xl">Ask us to pray</h2>
          <p className="mt-4 mb-8 text-on-deep-muted">Tell us as much or as little as you like. You don't have to give your name.</p>
          <MessageForm subject="Prayer request" compose={composePrayer}>
            <TextField name="prayer-name" label="Your name" autoComplete="name" optional />
            <TextArea name="request" label="What can we pray for?" />
            <label className="flex min-h-12 cursor-pointer items-center gap-4">
              <input type="checkbox" name="private" className="size-6 shrink-0 accent-accent" />
              Keep this between me and the pastoral team
            </label>
          </MessageForm>
        </div>
      </section>
    </>
  )
}
