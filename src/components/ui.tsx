import type { ReactNode } from 'react'
import { APP_STORE_URL, screenshot, type Lang } from '../config'

/** Pixel size of the exported screens (iPhone 6.9", 1320×2868 scaled). */
const SHOT_W = 400
const SHOT_H = 869

/**
 * An app screen in a plain iPhone bezel. The screens are real renders of the
 * app (see the screenshot pipeline in the app repo), so the bezel only adds
 * the hardware: rounded glass, a thin edge and the Dynamic Island.
 */
export function Phone({
  lang,
  screen,
  alt,
  sizes,
  eager = false,
  priority = false,
  className = '',
}: {
  lang: Lang
  screen: string
  alt: string
  /** The rendered CSS width, for the browser to pick 400w or 800w. */
  sizes: string
  /** Visible on load: don't wait for the lazy-loading threshold. */
  eager?: boolean
  /** The page's largest image: fetch it before everything else. */
  priority?: boolean
  className?: string
}) {
  const src = (w: number) => screenshot(lang, `${screen}-${w}.webp`)
  return (
    <div
      className={`relative rounded-[14%/6.4%] bg-[#05060A] p-[3.2%]
                  shadow-[0_50px_90px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.12),inset_0_0_0_1px_rgba(255,255,255,0.04)]
                  ${className}`}
    >
      <div className="relative overflow-hidden rounded-[11.5%/5.3%] bg-surface">
        <img
          src={src(SHOT_W)}
          srcSet={`${src(400)} 400w, ${src(800)} 800w`}
          sizes={sizes}
          width={SHOT_W}
          height={SHOT_H}
          alt={alt}
          loading={eager || priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchpriority: 'high' } : {})}
          className="block h-auto w-full"
        />
        {/* Dynamic Island: 126×37 pt on a 440 pt wide screen. */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[1.2%] h-[3.9%] w-[28.6%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  )
}

/** The one call to action, in the brand's CTA colour. */
export function AppStoreButton({
  label,
  aria,
  size = 'lg',
}: {
  label: string
  aria: string
  size?: 'sm' | 'lg'
}) {
  const sizing =
    size === 'lg' ? 'h-14 px-6 text-base gap-3 rounded-2xl' : 'h-9 px-4 text-sm gap-2 rounded-xl'
  return (
    <a
      href={APP_STORE_URL}
      aria-label={aria}
      rel="noopener"
      className={`inline-flex shrink-0 items-center font-semibold text-bg bg-pink
                  transition-[background-color,transform] duration-200 hover:bg-pink-deep active:scale-[0.98]
                  ${sizing}`}
    >
      <DownloadIcon className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
      {label}
    </a>
  )
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string
  title: string
  lead?: string
  id?: string
}) {
  return (
    <div className="max-w-prose">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-h2 font-extrabold">
        {title}
      </h2>
      {lead && <p className="mt-5 text-lead text-ink-2">{lead}</p>}
    </div>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-page px-4 sm:px-6 ${className}`}>{children}</div>
}

// ── Icons (24 px grid, 1.75 stroke) ──────────────────────────────────────────

type IconProps = { className?: string }

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const DownloadIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke} strokeWidth={2.25}>
    <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
  </svg>
)

export const CheckIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke} strokeWidth={2.25}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

export const ArrowIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/** Speech: a speaker with sound waves. */
export const VoiceIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </svg>
)

/** Out of the saddle: the hip rises. */
export const RiseIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke}>
    <path d="M12 20V5M6.5 10.5L12 5l5.5 5.5" />
  </svg>
)

/** Ghost: a dashed outline over a solid one. */
export const GhostIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke}>
    <circle cx="10" cy="12" r="6" />
    <circle cx="14" cy="12" r="6" strokeDasharray="2.2 2.4" />
  </svg>
)

export const LockIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </svg>
)

export const PlusIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke} strokeWidth={2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
