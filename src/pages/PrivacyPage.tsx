import { pageHref, type Lang } from '../config'
import { content } from '../content'
import { privacyContent } from '../privacyContent'
import { ArrowIcon, Container } from '../components/ui'

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const t = privacyContent[lang]
  const back = content[lang].nav.home

  return (
    <Container className="py-16 lg:py-24">
      <article className="mx-auto max-w-[44rem]">
        <a
          href={pageHref({ lang, kind: 'home' })}
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink-3 transition-colors hover:text-ink"
        >
          <ArrowIcon className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
          {back}
        </a>
        <h1 className="mt-8 text-h2 font-extrabold">{t.title}</h1>
        <p className="mt-3 font-mono text-eyebrow uppercase text-ink-3">{t.updated}</p>
        <p className="mt-8 text-lead text-ink-2">{t.intro}</p>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {t.sections.map((s) => (
            <section key={s.title} className="py-8">
              <h2 className="text-xl font-bold tracking-tight">{s.title}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink-2">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {s.links && (
                <ul className="mt-4 space-y-1.5 text-sm">
                  {s.links.map(([label, href]) => (
                    <li key={href}>
                      <a
                        href={href}
                        rel="noopener"
                        className="text-indigo-soft underline decoration-indigo-soft/40 underline-offset-4 transition-colors hover:decoration-indigo-soft"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </Container>
  )
}
