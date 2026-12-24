/* The poster's motifs: heart dividers, floral sprigs and a butterfly. */

export function HeartDivider({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex items-center justify-center gap-3 text-mocha ${className}`}>
      <span className="h-px w-16 bg-rose" />
      <span className="text-xs">♥</span>
      <span className="h-px w-16 bg-rose" />
    </span>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-mocha-deep">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
      <HeartDivider className="mt-3" />
    </div>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 200" fill="none" className={`pointer-events-none ${className}`}>
      <path d="M60 198C58 140 70 90 96 30M62 150C45 135 36 118 34 96M68 112C86 104 98 92 104 74M75 82C62 70 56 56 56 38" stroke="#95695C" strokeWidth="1.2" />
      {[[34, 96, -30], [104, 74, 35], [56, 38, -10], [96, 30, 30], [44, 128, -50], [88, 100, 55], [66, 60, -45]].map(
        ([x, y, r]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="5" ry="12" transform={`rotate(${r} ${x} ${y})`} fill="#E8C9C1" stroke="#95695C" />
        ),
      )}
    </svg>
  );
}

export function Butterfly({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 56" className={`pointer-events-none ${className}`}>
      <g fill="#E8C9C1" stroke="#95695C" strokeWidth="1.2">
        <path d="M31 28C20 2 2 2 4 16c1 10 14 14 27 12Z" />
        <path d="M33 28C44 2 62 2 60 16c-1 10-14 14-27 12Z" />
        <path d="M31 30c-14 0-22 8-17 17s14 2 17-17Z" />
        <path d="M33 30c14 0 22 8 17 17s-14 2-17-17Z" />
      </g>
      <path d="M32 18v30M32 18l-5-9M32 18l5-9" stroke="#34231E" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
