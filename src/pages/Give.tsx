import CopyRow from '../components/CopyRow'
import { ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import RisingText from '../components/ui/RisingText'
import { giving, links } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'

const steps = [
  'Open M-Pesa and choose Lipa na M-Pesa, then Pay Bill.',
  `Enter business number ${giving.paybill}.`,
  `Enter account number ${giving.account}.`,
  'Enter the amount and your M-Pesa PIN.',
  `Check the name reads ${giving.accountName} before you confirm.`,
]

/** One screen, split in two: the numbers to copy, and what to do with them. */
export default function Give() {
  usePageMeta('Give', 'Give to Nairobi Chapel Embakasi by M-Pesa. Paybill, account number and steps.')
  return (
    <>
      <section className="grid lg:min-h-svh lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-deep px-5 below-nav pb-14 text-on-deep md:px-10 lg:px-16 xl:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
          <h1 className="text-4xl"><RisingText text="Give by M-Pesa" /></h1>
          <p className="mt-6 max-w-[36ch] text-lg text-on-deep-muted">Your giving keeps the church running and pays for our work in Embakasi.</p>
          <div className="mt-10 max-w-[34rem] rounded-card bg-white p-6 text-black md:p-9">
            <dl>
              <CopyRow label="Paybill number" value={giving.paybill} />
              <CopyRow label="Account number" value={giving.account} />
            </dl>
            <p className="mt-5">Account name: <strong>{giving.accountName}</strong></p>
          </div>
        </div>
        <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:px-16 lg:pt-32">
          <h2 className="text-2xl">On your phone</h2>
          <ol className="mt-8 max-w-[34rem]">
            {steps.map((step, index) => (
              <li key={step} className="flex items-baseline gap-5 border-b border-rule py-4 text-lg last:border-b-0">
                <span aria-hidden="true" className="w-6 shrink-0 text-2xl font-medium text-brand">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap py-16 md:py-24">
          <h2 className="text-3xl">Where your gift goes</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {giving.funds.map(fund => (
              <div key={fund.name}>
                <dt className="text-xl font-medium">{fund.name}</dt>
                <dd className="mt-2 text-lg text-muted">{fund.use}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-[60ch] text-lg">To give to something in particular, or if a payment goes wrong, send us a message.</p>
          <ButtonLink to={links.whatsapp} variant="secondary" className="mt-5"><Icon name="whatsapp" />Message us on WhatsApp</ButtonLink>
        </div>
      </section>
    </>
  )
}
