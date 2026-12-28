import type { ReactNode } from 'react';
import { profile, type Palette, type Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'shield' && (
          <g transform="translate(232 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" x2={i % 2 ? 72 : 86} y1={56 + i * 14} y2={56 + i * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + i * 0.1} />
            ))}
            <path d="M40 124 l12 12 l26 -28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'flow' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="56" width="150" height="94" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="214" y="72" width="28" height="20" rx="4" strokeOpacity="0.7" />
            <line x1="214" x2="330" y1="124" y2="124" strokeWidth="3" strokeOpacity="0.4" strokeDasharray="18 8" />
            <g transform="translate(176 196)" fontFamily="Inter" fontSize="10" fill={a} stroke="none" letterSpacing="2">
              <circle cx="16" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" />
              <path d="M34 16 h46" stroke={a} strokeWidth="2" />
              <circle cx="96" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.8" />
              <path d="M112 8 l38 -22 M112 24 l38 22" stroke={a} strokeWidth="2" strokeOpacity="0.6" />
              <circle cx="166" cy="-18" r="10" fill={a} fillOpacity="0.8" />
              <circle cx="166" cy="50" r="10" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.5" />
            </g>
          </g>
        )}
        {project.motif === 'tenants' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={196 + c * 44}
                  y={50 + r * 44}
                  width="34"
                  height="34"
                  rx="7"
                  strokeWidth="1.6"
                  strokeOpacity={0.25 + ((r + c) % 3) * 0.25}
                  fill={(r + c) % 4 === 0 ? a : 'none'}
                  fillOpacity="0.25"
                />
              )),
            )}
            <path d="M188 200 h190" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M188 214 h190" strokeWidth="1" strokeOpacity="0.35" />
            <path d="M188 228 h190" strokeWidth="1" strokeOpacity="0.2" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M5 5l7 11v11M19 5l-7 11" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}

/**
 * Renders the owner's portrait when `profile.portrait` is configured,
 * or a cinematic Cyber Security shield & monogram artwork as a clean default.
 */
export function PortraitVisual({
  className = '',
  sizes = '(max-width: 1024px) 100vw, 54vw',
  lazy = false,
  decorative = false,
}: {
  className?: string;
  sizes?: string;
  lazy?: boolean;
  decorative?: boolean;
}) {
  if (profile.portrait) {
    return (
      <img
        src={profile.portrait.src}
        srcSet={profile.portrait.srcSet}
        sizes={sizes}
        alt={decorative ? '' : profile.portrait.alt}
        loading={lazy ? 'lazy' : undefined}
        className={className}
      />
    );
  }

  return (
    <div aria-hidden={decorative || undefined} className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 420 520" className="h-[82%] w-auto max-w-full drop-shadow-[0_24px_60px_rgba(229,19,43,0.3)]" aria-label={decorative ? undefined : profile.displayName}>
        <defs>
          <radialGradient id="yk-core" cx="50%" cy="42%" r="52%">
            <stop offset="0%" stopColor="#ff3d5a" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#7a0f24" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#07070a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="yk-shield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff3d5a" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f4f1ec" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e5132b" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="230" r="195" fill="url(#yk-core)" />
        <circle cx="210" cy="230" r="168" fill="none" stroke="#ff3d5a" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="210" cy="230" r="134" fill="none" stroke="#f4f1ec" strokeOpacity="0.1" strokeWidth="1" />
        <path
          d="M210 74 L334 120 V236 C334 328 280 390 210 426 C140 390 86 328 86 236 V120 Z"
          fill="#0b0b12"
          fillOpacity="0.72"
          stroke="url(#yk-shield)"
          strokeWidth="2.5"
        />
        <path
          d="M210 98 L312 136 V234 C312 312 267 364 210 396 C153 364 108 312 108 234 V136 Z"
          fill="none"
          stroke="#ff3d5a"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <text
          x="210"
          y="262"
          textAnchor="middle"
          fontFamily="Bebas Neue, Impact, sans-serif"
          fontSize="118"
          letterSpacing="6"
          fill="#f4f1ec"
        >
          YK
        </text>
        <text
          x="210"
          y="304"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontWeight="700"
          fontSize="11"
          letterSpacing="6"
          fill="#ff3d5a"
        >
          CYBER SECURITY
        </text>
      </svg>
    </div>
  );
}
