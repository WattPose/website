import type { Lang } from '../config'
import { content } from '../content'
import { CheckIcon, Container, Phone, SectionHead } from './ui'

export default function Features({ lang }: { lang: Lang }) {
  const t = content[lang].features
  const quoteLabel = lang === 'de' ? 'Aus der App' : 'From the app'
  const [open, close] = lang === 'de' ? ['„', '“'] : ['“', '”']

  return (
    <section id="features" aria-labelledby="features-title" className="py-20 lg:py-28">
      <Container>
        <SectionHead id="features-title" eyebrow={t.eyebrow} title={t.title} />

        <div className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
          {t.rows.map((row, i) => {
            const flip = i % 2 === 1
            return (
              <article
                key={row.screen}
                className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
                aria-labelledby={`feature-${i}`}
              >
                <div className={`relative flex justify-center ${flip ? 'lg:order-2' : ''}`}>
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 h-[70%] w-[70%] -translate-y-1/2 rounded-full bg-indigo/15 blur-[90px]"
                  />
                  <Phone
                    lang={lang}
                    screen={row.screen}
                    alt={row.alt}
                    sizes="(min-width: 640px) 300px, 70vw"
                    className="relative w-[70%] max-w-[300px]"
                  />
                </div>

                <div className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>
                  <p className="flex items-center gap-3">
                    <span className="eyebrow">{row.label}</span>
                    {row.tag && (
                      <span className="rounded-md border border-pink/50 px-1.5 py-0.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-pink">
                        {row.tag}
                      </span>
                    )}
                  </p>
                  <h3 id={`feature-${i}`} className="mt-4 text-h3 font-bold">
                    {row.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-lead text-ink-2">{row.text}</p>

                  {row.quote && (
                    <figure className="mt-7 max-w-prose rounded-2xl border border-line bg-surface px-5 py-4">
                      <figcaption className="font-mono text-eyebrow uppercase text-ink-3">{quoteLabel}</figcaption>
                      <blockquote className="mt-2 font-medium leading-relaxed">
                        {open}
                        {row.quote}
                        {close}
                      </blockquote>
                    </figure>
                  )}

                  <ul className="mt-7 space-y-3">
                    {row.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-2">
                        <CheckIcon className="mt-[0.2em] h-[1.1em] w-[1.1em] shrink-0 text-mint" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
