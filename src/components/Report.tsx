import type { Lang } from '../config'
import { screenshot } from '../config'
import { content } from '../content'
import { Container, SectionHead } from './ui'

export default function Report({ lang }: { lang: Lang }) {
  const t = content[lang].report

  return (
    <section id="report" aria-labelledby="report-title" className="border-y border-line bg-surface/50 py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <div className="min-w-0">
          <SectionHead id="report-title" eyebrow={t.eyebrow} title={t.title} lead={t.text} />
          <p className="mt-8 max-w-prose border-t border-line pt-6 text-[0.9375rem] leading-relaxed text-ink-3">
            {t.note}
          </p>
        </div>

        {/* The printed page, as it comes out of the app. */}
        <figure className="min-w-0">
          <div className="mx-auto max-w-[480px] rotate-[1.5deg] rounded-[6px] bg-white p-0 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.08)]">
            <img
              src={screenshot(lang, 'report.webp')}
              width={900}
              height={1273}
              alt={t.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-[6px]"
            />
          </div>
          <figcaption className="mx-auto mt-6 max-w-[480px] text-sm text-ink-3">{t.caption}</figcaption>
        </figure>
      </Container>
    </section>
  )
}
