import type { Lang } from '../config'
import { content } from '../content'
import { Container, SectionHead } from './ui'

/** A real sequence, so the steps are numbered. */
export default function HowItWorks({ lang }: { lang: Lang }) {
  const t = content[lang].how

  return (
    <section id="how" aria-labelledby="how-title" className="border-y border-line bg-surface/50 py-20 lg:py-28">
      <Container>
        <SectionHead id="how-title" eyebrow={t.eyebrow} title={t.title} />

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.steps.map(([title, text], i) => (
            <li key={title} className="relative min-w-0">
              <div className="flex items-center gap-4">
                <span className="num flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-indigo/60 font-mono text-sm font-medium text-indigo-soft">
                  {i + 1}
                </span>
                {/* Connector to the next step. */}
                {i < t.steps.length - 1 && (
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-indigo/50 to-transparent md:block" />
                )}
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
