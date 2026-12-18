import type { ReactNode } from "react";

/**
 * A flat drawing for each speciality, for the homepage's speciality cards.
 * Drawn here, in one colour: `currentColor` is the edition's colour
 * (`--edition-<word>` in app/globals.css), and the light parts are the
 * same colour at a lower opacity, so no new colour enters the site.
 * White details use the `--gray-0` token. Keyed by the speciality's `key`.
 */
const PAPER = "var(--gray-0)";
const INK = "var(--teal-950)";

const round = { strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

const DRAWINGS: Record<string, ReactNode> = {
  general_practice: (
    <>
      <path d="M50 18 C50 50 52 68 70 72 C88 68 90 50 90 18" stroke="currentColor" strokeWidth={7} {...round} />
      <circle cx={50} cy={16} r={6} fill="currentColor" />
      <circle cx={90} cy={16} r={6} fill="currentColor" />
      <path d="M70 72 C70 110 74 136 100 136 C124 136 128 118 128 104" stroke="currentColor" strokeOpacity={0.8} strokeWidth={7} {...round} />
      <circle cx={128} cy={90} r={17} fill="currentColor" />
      <circle cx={128} cy={90} r={9} fill={PAPER} />
      <circle cx={128} cy={90} r={4} fill="currentColor" fillOpacity={0.4} />
    </>
  ),
  paediatrics: (
    <>
      <circle cx={50} cy={50} r={18} fill="currentColor" fillOpacity={0.85} />
      <circle cx={110} cy={50} r={18} fill="currentColor" fillOpacity={0.85} />
      <circle cx={50} cy={50} r={8} fill={PAPER} fillOpacity={0.45} />
      <circle cx={110} cy={50} r={8} fill={PAPER} fillOpacity={0.45} />
      <circle cx={80} cy={86} r={42} fill="currentColor" />
      <ellipse cx={80} cy={103} rx={21} ry={16} fill={PAPER} fillOpacity={0.9} />
      <ellipse cx={80} cy={96} rx={7} ry={5} fill={INK} />
      <path d="M80 101 v5 M73 107 q7 6 14 0" stroke={INK} strokeWidth={3} {...round} />
      <circle cx={64} cy={78} r={5} fill={PAPER} />
      <circle cx={96} cy={78} r={5} fill={PAPER} />
      <circle cx={65} cy={79} r={2.5} fill={INK} />
      <circle cx={97} cy={79} r={2.5} fill={INK} />
    </>
  ),
  obstetrics_gynaecology: (
    <>
      <path d="M60 64 C42 54 30 58 26 72" stroke="currentColor" strokeOpacity={0.7} strokeWidth={7} {...round} />
      <path d="M100 64 C118 54 130 58 134 72" stroke="currentColor" strokeOpacity={0.7} strokeWidth={7} {...round} />
      <ellipse cx={28} cy={88} rx={10} ry={13} fill="currentColor" fillOpacity={0.45} />
      <ellipse cx={132} cy={88} rx={10} ry={13} fill="currentColor" fillOpacity={0.45} />
      <path d="M58 58 C58 50 102 50 102 58 C104 82 94 98 88 104 L88 126 C88 133 72 133 72 126 L72 104 C66 98 56 82 58 58 Z" fill="currentColor" />
      <circle cx={80} cy={76} r={11} fill={PAPER} fillOpacity={0.4} />
      <circle cx={80} cy={76} r={5} fill={PAPER} fillOpacity={0.8} />
    </>
  ),
  dermatology: (
    <>
      <rect x={10} y={84} width={150} height={66} fill="currentColor" fillOpacity={0.16} />
      <path d="M10 72 Q35 62 60 72 T110 72 T160 72 V88 Q135 98 110 88 T60 88 T10 88 Z" fill="currentColor" />
      <ellipse cx={92} cy={124} rx={9} ry={11} fill="currentColor" fillOpacity={0.7} />
      <path d="M92 116 L92 74 C92 52 100 38 114 26" stroke="currentColor" strokeWidth={4} {...round} />
      <ellipse cx={52} cy={120} rx={8} ry={10} fill="currentColor" fillOpacity={0.7} />
      <path d="M52 112 L52 76 C52 58 46 46 36 36" stroke="currentColor" strokeWidth={4} {...round} />
      <path d="M134 34 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 z" fill="currentColor" fillOpacity={0.55} />
    </>
  ),
  ent: (
    <>
      <path d="M32 62 q-8 16 0 32 M20 52 q-14 26 0 52" stroke="currentColor" strokeOpacity={0.45} strokeWidth={4} {...round} />
      <path
        d="M70 26 C110 16 138 46 132 80 C128 102 112 108 108 122 C104 140 80 146 70 130 C64 120 70 112 76 106 C84 98 80 92 74 88 C62 80 56 66 58 50 C60 38 64 30 70 26 Z"
        fill="currentColor"
      />
      <path d="M78 52 C90 44 110 50 112 68 C114 82 102 88 96 96" stroke={PAPER} strokeOpacity={0.75} strokeWidth={6} {...round} />
      <circle cx={88} cy={78} r={6} fill={PAPER} fillOpacity={0.6} />
    </>
  ),
  physiotherapy: (
    <>
      <path d="M24 138 H146" stroke="currentColor" strokeOpacity={0.3} strokeWidth={4} {...round} />
      <circle cx={110} cy={100} r={13} fill="currentColor" fillOpacity={0.18} />
      <circle cx={92} cy={28} r={11} fill="currentColor" />
      <path
        d="M90 44 L82 84 M88 52 L112 34 M88 52 L64 40 M82 84 L110 100 L114 132 M82 84 L58 112 L34 126"
        stroke="currentColor"
        strokeWidth={10}
        {...round}
      />
    </>
  ),
  ophthalmology: (
    <>
      <path d="M40 54 L34 44 M60 46 L57 35 M80 43 V32 M100 46 L103 35 M120 54 L126 44" stroke="currentColor" strokeWidth={4} {...round} />
      <path d="M16 80 C44 40 116 40 144 80 C116 120 44 120 16 80 Z" fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={6} strokeLinejoin="round" />
      <circle cx={80} cy={80} r={26} fill="currentColor" />
      <circle cx={80} cy={80} r={11} fill={INK} />
      <circle cx={89} cy={71} r={5} fill={PAPER} />
    </>
  ),
  orthopaedics: (
    <g transform="rotate(-35 80 80)">
      <rect x={44} y={70} width={72} height={20} fill="currentColor" />
      <circle cx={44} cy={67} r={13} fill="currentColor" />
      <circle cx={44} cy={93} r={13} fill="currentColor" />
      <circle cx={116} cy={67} r={13} fill="currentColor" />
      <circle cx={116} cy={93} r={13} fill="currentColor" />
      <rect x={72} y={62} width={16} height={36} fill={PAPER} fillOpacity={0.6} />
      <path d="M52 76 H66 M94 76 H108" stroke={PAPER} strokeOpacity={0.45} strokeWidth={4} {...round} />
    </g>
  ),
  general_surgery: (
    <>
      <g transform="rotate(-30 80 70)">
        <rect x={24} y={64} width={70} height={14} rx={3} fill="currentColor" />
        <path d="M94 64 L134 64 C144 64 148 72 138 78 L94 78 Z" fill="currentColor" fillOpacity={0.45} />
      </g>
      <path d="M28 132 H136" stroke="currentColor" strokeOpacity={0.6} strokeWidth={4} {...round} />
      <path d="M40 124 L48 140 M60 124 L68 140 M80 124 L88 140 M100 124 L108 140 M120 124 L128 140" stroke="currentColor" strokeWidth={4} {...round} />
    </>
  ),
  diabetology: (
    <>
      <rect x={42} y={30} width={66} height={98} rx={10} fill="currentColor" />
      <rect x={52} y={42} width={46} height={34} rx={4} fill={PAPER} fillOpacity={0.92} />
      <rect x={58} y={52} width={22} height={5} rx={1} fill="currentColor" fillOpacity={0.6} />
      <rect x={58} y={62} width={32} height={5} rx={1} fill="currentColor" fillOpacity={0.35} />
      <circle cx={63} cy={98} r={7} fill={PAPER} fillOpacity={0.5} />
      <circle cx={87} cy={98} r={7} fill={PAPER} fillOpacity={0.5} />
      <rect x={69} y={124} width={12} height={22} fill="currentColor" fillOpacity={0.45} />
      <path d="M132 56 C132 56 116 76 116 88 C116 97 123 104 132 104 C141 104 148 97 148 88 C148 76 132 56 132 56 Z" fill="currentColor" fillOpacity={0.7} />
    </>
  ),
};

export function SpecialityIllustration({ speciality, color, className }: { speciality: string; color: string; className?: string }) {
  const drawing = DRAWINGS[speciality];
  if (!drawing) return null;
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" focusable="false" className={className} style={{ color }}>
      <circle cx={100} cy={96} r={74} fill="currentColor" fillOpacity={0.07} />
      {drawing}
    </svg>
  );
}
