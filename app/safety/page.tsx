import Link from 'next/link'
import {
  ArrowRight,
  CircleHelp,
  LockKeyhole,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react'

const COLORS = {
  surface: '#F6F7F3',
  ink: '#26251F',
  primary: '#1F4B3F',
  accent: '#C97A3D',
  muted: '#78766E',
  border: '#E6E4DC',
}

const SAFETY_TIPS = [
  {
    icon: LockKeyhole,
    title: 'Protect your account',
    text: 'Never share your password, M-Pesa PIN, or one-time verification codes.',
  },
  {
    icon: PackageCheck,
    title: 'Check order details',
    text: 'Use the order details in your app to confirm the delivery you are expecting.',
  },
  {
    icon: MessageCircle,
    title: 'Tell us about concerns',
    text: 'If something does not look right, contact our team through the website form.',
  },
  {
    icon: ShieldCheck,
    title: 'Use trusted channels',
    text: 'Only use the official Jambo app and website for orders and support.',
  },
]

export const metadata = {
  title: 'Safety & Security | Jambo Food Delivery',
  description:
    'Learn simple ways to keep your Jambo Food Delivery account, payments, and orders safe.',
}

export default function SafetyPage() {
  return (
    <main style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}>
      <section className="px-6 pb-16 pt-16 md:pb-20 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/help"
            className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-4 py-2 text-[13px] transition-colors hover:bg-white"
            style={{ borderColor: COLORS.border, color: COLORS.primary }}
          >
            <CircleHelp size={16} />
            Help centre
          </Link>
          <div className="mt-8 max-w-3xl">
            <p
              className="text-sm font-medium uppercase tracking-[0.18em]"
              style={{ color: COLORS.accent }}
            >
              Safety &amp; security
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Your safety matters at every step.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 md:text-lg" style={{ color: COLORS.muted }}>
              A few simple habits can help keep your account, payments, and deliveries secure.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {SAFETY_TIPS.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border bg-white p-6"
                style={{ borderColor: COLORS.border }}
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: '#EAF0EC', color: COLORS.primary }}
                >
                  <Icon size={20} />
                </div>
                <h2 className="mt-4 font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-6" style={{ color: COLORS.muted }}>
                  {text}
                </p>
              </article>
            ))}
          </div>

          <div
            className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl p-8 text-white md:flex-row md:items-center md:p-10"
            style={{ backgroundColor: COLORS.primary }}
          >
            <div>
              <h2 className="text-2xl font-semibold">Need help or have a concern?</h2>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Our team is ready to help with questions about your account or order.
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
        </div>
      </section>
    </main>
  )
}
