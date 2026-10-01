import type { Lang } from '../config'
import { screenshot } from '../config'
import { content } from '../content'
import { Container, GhostIcon, RiseIcon, SectionHead, VoiceIcon } from './ui'

/**
 * HUD pieces cut from renders of the live view (export_web.py). Widths are
 * their share of the 1320 px wide screen they came from, so in the panel
 * below they keep the proportions they have on the phone.
 */
const PIECES = [
  { file: 'hud_feedback.webp', w: 816, h: 128, share: 1224 / 1320, alt: 'feedback' },
  { file: 'hud_metrics.webp', w: 557, h: 260, share: 836 / 1320, alt: 'metrics' },
  { file: 'hud_standing.webp', w: 816, h: 154, share: 1224 / 1320, alt: 'standing' },
  { file: 'hud_ghost.webp', w: 545, h: 110, share: 817 / 1320, alt: 'ghost' },
] as const

const ICONS = [VoiceIcon, RiseIcon, GhostIcon]

/** Corner marks of a camera viewfinder. */
function Corners() {
  const c = 'absolute h-6 w-6 border-ink-3/60'
  return (
    <>
      <span aria-hidden="true" className={`${c} left-4 top-4 rounded-tl-lg border-l-2 border-t-2`} />
      <span aria-hidden="true" className={`${c} right-4 top-4 rounded-tr-lg border-r-2 border-t-2`} />
      <span aria-hidden="true" className={`${c} bottom-4 left-4 rounded-bl-lg border-b-2 border-l-2`} />
      <span aria-hidden="true" className={`${c} bottom-4 right-4 rounded-br-lg border-b-2 border-r-2`} />
    </>
  )
}

export default function Live({ lang }: { lang: Lang }) {
  const t = content[lang].live

  return (
    <section id="live" aria-labelledby="live-title" className="border-y border-line bg-surface/50 py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="min-w-0">
          <SectionHead id="live-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
          <ul className="mt-10 space-y-7">
            {t.items.map(([label, text], i) => {
              const Icon = ICONS[i]
              return (
                <li key={label} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-raised text-indigo-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{label}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <figure className="min-w-0">
          <div className="relative mx-auto max-w-[460px] overflow-hidden rounded-[28px] bg-black px-[3.6%] py-14 ring-1 ring-line">
            <Corners />
            <p className="absolute left-1/2 top-5 -translate-x-1/2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-3">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-coral align-[0.05em]" aria-hidden="true" />
              Live
            </p>
            <div className="flex flex-col gap-4">
              {PIECES.map((p) => (
                <img
                  key={p.file}
                  src={screenshot(lang, p.file)}
                  width={p.w}
                  height={p.h}
                  alt={t.alts[p.alt]}
                  loading="lazy"
                  decoding="async"
                  style={{ width: `${(p.share / 0.928) * 100}%` }}
                  className="block h-auto max-w-full"
                />
              ))}
            </div>
          </div>
          <figcaption className="mx-auto mt-4 max-w-[460px] text-sm text-ink-3">{t.caption}</figcaption>
        </figure>
      </Container>
    </section>
  )
}
