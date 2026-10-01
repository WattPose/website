import { BASE, type Lang } from '../config'
import { content } from '../content'
import { AppStoreButton, Container } from './ui'

export default function FinalCta({ lang }: { lang: Lang }) {
  const t = content[lang].cta
  const a = content[lang].appStore

  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-pink/10 blur-[140px]"
      />
      <Container className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-5">
          <img
            src={`${BASE}app-logo.jpeg`}
            alt=""
            width={72}
            height={72}
            loading="lazy"
            className="h-[72px] w-[72px] shrink-0 rounded-[18px] ring-1 ring-line"
          />
          <div className="min-w-0">
            <h2 id="cta-title" className="text-h3 font-extrabold">
              {t.title}
            </h2>
            <p className="mt-2 text-ink-2">{t.text}</p>
          </div>
        </div>
        <AppStoreButton label={a.cta} aria={a.aria} />
      </Container>
    </section>
  )
}
