import type { Lang } from '../config'
import { content } from '../content'
import { Container, Phone, SectionHead } from './ui'

export default function History({ lang }: { lang: Lang }) {
  const t = content[lang].history

  return (
    <section aria-labelledby="history-title" className="py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="min-w-0">
          <SectionHead id="history-title" eyebrow={t.eyebrow} title={t.title} lead={t.text} />
          <p className="mt-8 max-w-prose border-t border-line pt-6 text-[0.9375rem] leading-relaxed text-ink-3">
            {t.note}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:gap-8">
          {t.shots.map(([screen, caption, alt], i) => (
            <figure key={screen} className={`min-w-0 ${i === 1 ? 'mt-12' : ''}`}>
              <Phone lang={lang} screen={screen} alt={alt} sizes="(min-width: 1024px) 260px, 44vw" />
              <figcaption className="mt-4 font-mono text-eyebrow uppercase text-ink-3">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
