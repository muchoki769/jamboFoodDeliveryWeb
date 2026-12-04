import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowRight,
  CircleHelp,
  MapPin,
  PackageCheck,
} from 'lucide-react'

const APP_URL = 'https://play.google.com/store/apps/details?id=com.jambofooddelivery'
const COLORS = {
  surface: '#F6F7F3',
  ink: '#26251F',
  primary: '#1F4B3F',
  accent: '#C97A3D',
  muted: '#78766E',
  border: '#E6E4DC',
}

const FAQS = [
  {
    question: 'How do I find restaurants that deliver to me?',
    answer:
      'Open the Jambo Food Delivery app and browse restaurants available for your delivery location.',
  },
  {
    question: 'How can I follow my delivery?',
    answer:
      'Open your active order in the app to check its latest status and follow delivery progress.',
  },
  {
    question: 'Which payment methods can I use?',
    answer:
      'Available payment options are shown at checkout in the app. Jambo supports M-Pesa and card payments.',
  },
  {
    question: 'I need help with an order. What should I do?',
    answer:
      'Send our support team a message with your name, contact email, and a short description of the issue. For order issues, include your order details.',
  },
]

export const metadata = {
  title: 'Help Centre | Jambo Food Delivery',
  description:
    'Find answers to common Jambo Food Delivery questions and contact our support team.',
}

export default function HelpPage() {
  return (
    <main style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}>
      <section className="relative overflow-hidden px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full opacity-10" style={{ backgroundColor: COLORS.accent }} />
        <div className="absolute -bottom-36 left-[-6rem] h-80 w-80 rounded-full opacity-10" style={{ backgroundColor: COLORS.primary }} />
        <div className="relative mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-4 py-2 text-[13px]" style={{ borderColor: COLORS.border, color: COLORS.primary }}>
            <CircleHelp size={16} />
            Jambo support
          </div>
          <div className="mt-8 grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em]" style={{ color: COLORS.accent }}>
                Here to help
              </p>
              <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Good food should come with good support.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 md:text-lg" style={{ color: COLORS.muted }}>
                Quick answers and a direct way to reach our team whenever you need us.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  Contact our team <ArrowRight size={16} />
                </Link>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3 text-sm font-medium transition-colors hover:bg-gray-50"
                  style={{ borderColor: COLORS.border, color: COLORS.ink }}
                >
                  Open the app <ArrowDownRight size={16} />
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
              <div className="rounded-2xl border bg-white p-5" style={{ borderColor: COLORS.border }}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: '#EAF0EC', color: COLORS.primary }}>
                  <MapPin size={20} />
                </div>
                <h2 className="mt-4 font-semibold">Discover nearby</h2>
                <p className="mt-1 text-sm leading-6" style={{ color: COLORS.muted }}>
                  Browse restaurants serving your area in the Jambo app.
                </p>
              </div>
              <div className="rounded-2xl border bg-white p-5" style={{ borderColor: COLORS.border }}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: '#F7EDE4', color: COLORS.accent }}>
                  <PackageCheck size={20} />
                </div>
                <h2 className="mt-4 font-semibold">Follow your order</h2>
                <p className="mt-1 text-sm leading-6" style={{ color: COLORS.muted }}>
                  Check the status of an active delivery from your order in the app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em]" style={{ color: COLORS.accent }}>
              Frequently asked
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Answers at a glance.</h2>
            <p className="mt-4 max-w-sm text-[15px] leading-7" style={{ color: COLORS.muted }}>
              Can&apos;t find what you&apos;re looking for? Send us a message and we&apos;ll point you in the right direction.
            </p>
            <Link href="/#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: COLORS.primary }}>
              Message support <ArrowRight size={16} />
            </Link>
          </div>
          <div className="divide-y rounded-2xl border bg-white px-6" style={{ borderColor: COLORS.border }}>
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium">
                  {faq.question}
                  <span className="text-xl transition-transform group-open:rotate-45" style={{ color: COLORS.accent }}>+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-6" style={{ color: COLORS.muted }}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl p-8 text-white md:flex-row md:items-center md:p-12" style={{ backgroundColor: COLORS.primary }}>
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Still need a hand?</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Our team is ready to help with your question, feedback, or partnership inquiry.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold"
            style={{ color: COLORS.primary }}
          >
            Contact us <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
