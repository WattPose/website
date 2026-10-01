import type { Lang } from '../config'
import { content } from '../content'
import { Container, SectionHead } from './ui'

// ── Skeleton geometry ────────────────────────────────────────────────────────
//
// The same rider the app draws for its demo session
// (lib/core/demo/demo_data_seeder.dart, _buildHeroFrame): a side view on the
// hoods in the pixel space of a 720×1280 portrait camera frame, image y
// growing downward. Drawing it in those pixels keeps every angle true.

type Pt = { x: number; y: number }

const BACK_ANGLE = 46.5 // degrees from vertical, the demo session's average
const rad = (deg: number) => (deg * Math.PI) / 180

/** Offset of a segment of [len] px leaning [deg] forward from vertical. */
const along = (from: Pt, len: number, deg: number): Pt => ({
  x: from.x + len * Math.sin(rad(deg)),
  y: from.y - len * Math.cos(rad(deg)),
})

const hip: Pt = { x: 230, y: 760 }
const shoulder = along(hip, 300, BACK_ANGLE)
const nose = along(shoulder, 80, BACK_ANGLE + 20)
const wrist: Pt = { x: shoulder.x + 190, y: shoulder.y + 170 }
const elbow: Pt = { x: (shoulder.x + wrist.x) / 2 + 10, y: (shoulder.y + wrist.y) / 2 + 35 }
// Near leg at the top of the stroke, far leg extended at the bottom.
const kneeUp: Pt = { x: hip.x + 215, y: hip.y + 80 }
const ankleUp: Pt = { x: kneeUp.x - 40, y: kneeUp.y + 220 }
const kneeDown: Pt = { x: hip.x + 110, y: hip.y + 200 }
const ankleDown: Pt = { x: kneeDown.x + 35, y: kneeDown.y + 218 }

const unit = (a: Pt, b: Pt): Pt => {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const l = Math.hypot(dx, dy)
  return { x: dx / l, y: dy / l }
}

/**
 * SVG arc of radius [r] around [c] from direction [u1] to [u2], the short
 * way round. In SVG's y-down space a positive 2D cross product means the
 * short way is clockwise, which is sweep-flag 1.
 */
function arc(c: Pt, u1: Pt, u2: Pt, r: number) {
  const sweep = u1.x * u2.y - u1.y * u2.x > 0 ? 1 : 0
  const p1 = { x: c.x + u1.x * r, y: c.y + u1.y * r }
  const p2 = { x: c.x + u2.x * r, y: c.y + u2.y * r }
  return { p1, p2, d: `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 ${sweep} ${p2.x} ${p2.y}` }
}

const UP: Pt = { x: 0, y: -1 }
const backArc = arc(hip, UP, unit(hip, shoulder), 150)
const kneeArc = arc(kneeDown, unit(kneeDown, hip), unit(kneeDown, ankleDown), 46)

const line = (a: Pt, b: Pt) => `M ${a.x} ${a.y} L ${b.x} ${b.y}`

function SkeletonFigure({ lang }: { lang: Lang }) {
  const f = content[lang].measure.figure
  const value = lang === 'de' ? '46,5°' : '46.5°'

  return (
    <svg
      viewBox="30 380 750 860"
      role="img"
      aria-labelledby="skeleton-title"
      className="h-auto w-full"
    >
      <title id="skeleton-title">{f.title}</title>

      {/* Plumb line from the hip: the zero of the back angle. */}
      <path d={`M ${hip.x} ${hip.y} L ${hip.x} 440`} stroke="#94A3B8" strokeWidth="3" strokeDasharray="10 10" />
      <text x={hip.x} y="420" textAnchor="middle" className="fill-ink-3 font-mono" fontSize="22" letterSpacing="2">
        {f.plumb.toUpperCase()}
      </text>

      {/* The measured angle: a filled wedge and its arc. */}
      <path d={`M ${hip.x} ${hip.y} L ${backArc.p1.x} ${backArc.p1.y} ${backArc.d.replace(/^M [^A]+/, '')} Z`} fill="rgba(99,102,241,0.16)" />
      <path d={backArc.d} fill="none" stroke="#A5B4FC" strokeWidth="4" />

      {/* Bones. Far-side limbs dimmer, as the camera sees them. */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={`${line(hip, kneeDown)} L ${ankleDown.x} ${ankleDown.y}`} stroke="#10B981" strokeOpacity="0.45" strokeWidth="11" />
        <path d={`${line(hip, kneeUp)} L ${ankleUp.x} ${ankleUp.y}`} stroke="#10B981" strokeWidth="11" />
        <path d={`${line(shoulder, elbow)} L ${wrist.x} ${wrist.y}`} stroke="#10B981" strokeWidth="11" />
        <path d={line(shoulder, nose)} stroke="#10B981" strokeWidth="11" />
        {/* The torso is what the back angle measures. */}
        <path d={line(hip, shoulder)} stroke="#6366F1" strokeWidth="14" />
      </g>

      {/* Knee extension arc on the extended leg. */}
      <path d={kneeArc.d} fill="none" stroke="#A5B4FC" strokeWidth="4" />

      {/* Head position marker. */}
      <circle cx={nose.x} cy={nose.y} r="36" fill="none" stroke="#A5B4FC" strokeWidth="3" strokeDasharray="6 7" />

      {/* Joints. */}
      <g fill="#FFFFFF">
        {[hip, shoulder, nose, elbow, wrist, kneeUp, ankleUp].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="9" />
        ))}
        {[kneeDown, ankleDown].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="8" fillOpacity="0.55" />
        ))}
      </g>

      {/* Labels. */}
      <text x={hip.x + 16} y="548" className="fill-ink-2 font-mono" fontSize="22" letterSpacing="1.5">
        {f.back.toUpperCase()}
      </text>
      <text x={hip.x + 14} y="600" className="fill-ink font-sans" fontSize="48" fontWeight="800" letterSpacing="-1">
        {value}
      </text>
      <text x={kneeDown.x - 64} y={kneeDown.y + 10} textAnchor="end" className="fill-ink-2 font-mono" fontSize="22" letterSpacing="1.5">
        {f.knee.toUpperCase()}
      </text>
      <text x={nose.x + 52} y={nose.y - 26} className="fill-ink-2 font-mono" fontSize="22" letterSpacing="1.5">
        {f.head.toUpperCase()}
      </text>
    </svg>
  )
}

export default function Measure({ lang }: { lang: Lang }) {
  const t = content[lang].measure

  return (
    <section id="measure" aria-labelledby="measure-title" className="py-20 lg:py-28">
      <Container>
        <SectionHead id="measure-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <figure className="rounded-3xl border border-line bg-surface/60 px-4 pb-5 pt-6 sm:px-8">
            <div className="mx-auto max-w-[440px]">
              <SkeletonFigure lang={lang} />
            </div>
            <figcaption className="mt-4 text-sm text-ink-3">{t.figure.caption}</figcaption>
          </figure>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {(
              [
                [t.sideTitle, t.side],
                [t.frontTitle, t.front],
              ] as const
            ).map(([title, rows]) => (
              <div key={title} className="min-w-0">
                <h3 className="font-mono text-eyebrow uppercase text-ink-3">{title}</h3>
                <dl className="mt-4 divide-y divide-line border-y border-line">
                  {rows.map(([name, desc]) => (
                    <div key={name} className="py-4">
                      <dt className="font-semibold">{name}</dt>
                      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}

            <ul className="space-y-3 text-[0.9375rem] leading-relaxed text-ink-2 sm:col-span-2 lg:col-span-1 xl:col-span-2">
              {t.notes.map((n) => (
                <li key={n} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-soft" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
