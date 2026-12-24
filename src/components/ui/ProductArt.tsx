/* Original line-art placeholders, used until real product photography exists. */
import type { ArtKind } from "@/types/product";

const INK = "#34231E";

const dresses: Partial<Record<ArtKind, { body: string; detail: string }>> = {
  "a-line": {
    body: "M78 52 92 46q8 14 16 0l14 6 14 26-14 8-6-12-2 34 36 112q-50 18-100 0l36-112-2-34-6 12-14-8Z",
    detail: "M86 108h28M100 112l-8 108M108 112l18 104",
  },
  wrap: {
    body: "M76 54 90 46l10 40 10-40 14 8 20 40-15 7-13-22-2 33 26 110q-40 14-80 0l26-110-2-33-13 22-15-7Z",
    detail: "M86 112h28M112 112q12 26 4 54M110 112q-2 30-14 46",
  },
  maxi: {
    body: "M84 44h6q10 18 20 0h6l4 34-8 30 40 140q-52 20-104 0l40-140-8-30Z",
    detail: "M88 108h24M96 112 78 250M104 112l20 136",
  },
  slip: {
    body: "M80 72q20 18 40 0l-6 46 22 120q-36 14-72 0l22-120Z",
    detail: "M80 72l6-30M120 72l-6-30M86 118h28",
  },
};

function Jewel({ kind, hex }: { kind: ArtKind; hex: string }) {
  const gem = { fill: hex, stroke: INK, strokeWidth: 1.2 };
  switch (kind) {
    case "earrings":
      return (
        <>
          {[66, 134].map((x) => (
            <g key={x}>
              <circle cx={x} cy="96" r="7" {...gem} />
              <path d={`M${x} 103v34`} />
              <path d={`M${x} 137c-26 30-26 56 0 62 26-6 26-32 0-62Z`} {...gem} />
              <circle cx={x} cy="178" r="6" fill="#fff" />
            </g>
          ))}
        </>
      );
    case "necklace":
      return (
        <>
          <path d="M44 66c4 82 34 112 56 112s52-30 56-112" />
          <circle cx="100" cy="196" r="17" {...gem} />
          <circle cx="100" cy="196" r="6" fill="#fff" />
        </>
      );
    case "bracelet":
      return (
        <>
          <ellipse cx="100" cy="142" rx="62" ry="40" />
          {[[52, 167], [76, 179], [100, 182], [124, 179], [148, 167]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y + 8} r="7" {...gem} />
          ))}
        </>
      );
    case "ring":
      return (
        <>
          <ellipse cx="100" cy="174" rx="46" ry="48" />
          <ellipse cx="100" cy="174" rx="38" ry="40" />
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="100" cy="110" rx="9" ry="15" transform={`rotate(${r} 100 124)`} {...gem} />
          ))}
          <circle cx="100" cy="124" r="7" fill="#fff" />
        </>
      );
    case "set":
      return (
        <>
          <path d="M46 62c4 70 32 96 54 96s50-26 54-96" />
          {[[58, 108], [72, 134], [86, 150], [100, 158], [114, 150], [128, 134], [142, 108]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="6" {...gem} />
          ))}
          {[74, 126].map((x) => (
            <g key={x}>
              <path d={`M${x} 196v18`} />
              <circle cx={x} cy="224" r="10" {...gem} />
            </g>
          ))}
        </>
      );
    default:
      return (
        <>
          <path d="M40 168q60-22 120 0-60 22-120 0Z" />
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="100" cy="128" rx="13" ry="23" transform={`rotate(${r} 100 148)`} {...gem} />
          ))}
          <circle cx="100" cy="148" r="10" fill="#fff" />
        </>
      );
  }
}

export function ProductArt({ kind, hex, label, className }: { kind: ArtKind; hex: string; label: string; className?: string }) {
  const dress = dresses[kind];
  return (
    <svg
      viewBox="0 0 200 280"
      role="img"
      aria-label={label}
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="1.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {dress ? (
        <>
          <path d="M100 34q0-8 7-10t2-9M100 34 70 52h60Z" stroke="#95695C" />
          <path d={dress.body} fill={hex} />
          <path d={dress.detail} />
        </>
      ) : (
        <Jewel kind={kind} hex={hex} />
      )}
    </svg>
  );
}
