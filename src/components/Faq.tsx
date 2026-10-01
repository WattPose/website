import type { Lang } from '../config'
import { content } from '../content'
import { Container, PlusIcon } from './ui'

/** Native <details>: works without JavaScript and with every screen reader. */
export default function Faq({ lang }: { lang: Lang }) {
  const t = content[lang].faq

  return (
    <section id="faq" aria-labelledby="faq-title" className="pb-20 lg:pb-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="faq-title" className="mt-4 text-h2 font-extrabold">
            {t.title}
          </h2>
        </div>

        <div className="faq min-w-0 divide-y divide-line border-y border-line">
          {t.items.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex items-start justify-between gap-6 py-5 text-[1.0625rem] font-semibold transition-colors hover:text-indigo-soft">
                {q}
                <PlusIcon className="plus mt-0.5 h-5 w-5 shrink-0 text-ink-3" />
              </summary>
              <p className="max-w-prose pb-6 pr-10 leading-relaxed text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
