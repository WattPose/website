import type { Lang } from '../config'
import { content } from '../content'
import { AppStoreButton, ArrowIcon, CheckIcon, Container, Phone } from './ui'

export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang].hero
  const a = content[lang].appStore

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="chart-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[720px] w-[720px] rounded-full bg-indigo/25 blur-[140px]"
      />

      <Container className="relative grid items-center gap-14 pb-14 pt-14 sm:pt-20 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-20 lg:pt-24">
        <div className="min-w-0">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 id="hero-title" className="mt-5 text-display font-extrabold">
            {t.title}
          </h1>
          <p className="mt-7 max-w-prose text-lead text-ink-2">{t.lead}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <AppStoreButton label={a.cta} aria={a.aria} />
            <a
              href="#how"
              className="group inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-indigo-soft"
            >
              {t.secondary}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-3">
            {t.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-mint" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Three real screens: the verdict in front, progress and power behind. */}
        <div className="relative mx-auto aspect-[100/104] w-full max-w-[540px]">
          <div className="fan-left absolute left-0 top-[9%] z-10 w-[38%] origin-bottom brightness-[0.82]">
            <Phone lang={lang} screen="03_collapse_trend" alt={t.phoneAlts[1]} sizes="(min-width: 1024px) 205px, 38vw" eager />
          </div>
          <div className="fan-right absolute right-0 top-[12%] z-10 w-[38%] origin-bottom brightness-[0.82]">
            <Phone lang={lang} screen="01_posture_power" alt={t.phoneAlts[2]} sizes="(min-width: 1024px) 205px, 38vw" eager />
          </div>
          <div className="absolute left-[27%] top-0 z-20 w-[46%]">
            <Phone lang={lang} screen="02_post_workout" alt={t.phoneAlts[0]} sizes="(min-width: 1024px) 250px, 46vw" priority />
          </div>
        </div>
      </Container>

      {/* Readout of the sample session the screenshots show. */}
      <Container className="relative pb-16 lg:pb-24">
        <p className="mb-3 font-mono text-eyebrow uppercase text-ink-3">{t.readoutLabel}</p>
        <dl className="grid grid-cols-2 border-y border-line sm:grid-cols-4 sm:divide-x sm:divide-line">
          {t.readout.map(([label, value], i) => (
            <div
              key={label}
              className={`flex flex-col-reverse gap-1 py-5 sm:px-6 sm:first:pl-0 ${
                i % 2 === 1 ? 'border-l border-line pl-4 sm:border-l-0' : ''
              } ${i > 1 ? 'border-t border-line sm:border-t-0' : ''}`}
            >
              <dt className="font-mono text-eyebrow uppercase text-ink-3">{label}</dt>
              <dd className="num text-[1.75rem] font-bold tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
