import { pageHref, type Lang } from '../config'
import { content } from '../content'
import { ArrowIcon, Container, LockIcon } from './ui'

export default function PrivacyBand({ lang }: { lang: Lang }) {
  const t = content[lang].privacy

  return (
    <section aria-labelledby="privacy-title" className="py-20 lg:py-24">
      <Container>
        <div className="grid gap-8 rounded-3xl border border-line bg-[radial-gradient(120%_140%_at_0%_0%,rgba(16,185,129,0.10),transparent_55%)] p-7 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-mint/40 text-mint">
            <LockIcon className="h-7 w-7" />
          </span>
          <div className="min-w-0">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="privacy-title" className="mt-3 text-h3 font-bold">
              {t.title}
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed text-ink-2">{t.text}</p>
          </div>
          <a
            href={pageHref({ lang, kind: 'privacy' })}
            className="group inline-flex items-center gap-2 justify-self-start font-semibold text-ink transition-colors hover:text-mint md:justify-self-end"
          >
            {t.link}
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </section>
  )
}
