// Glifo, a personagem da HumanCode: um carácter entre parêntesis angulares.
export type Mood = "feliz" | "triste" | "pensativo" | "festa";

const TILT: Record<Mood, number> = { feliz: 0, triste: 10, pensativo: 0, festa: -16 };

export function Glifo({ mood = "feliz", size = 96, className = "" }: { mood?: Mood; size?: number; className?: string }) {
  const t = TILT[mood];
  const dy = mood === "festa" ? -6 : mood === "triste" ? 6 : 0;
  return (
    <svg className={`glifo glifo-${mood} ${className}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="miter" strokeLinecap="square">
        <path d="M22 42 L8 62 L22 82" transform={`translate(0 ${dy}) rotate(${-t} 22 62)`} />
        <path d="M98 42 L112 62 L98 82" transform={`translate(0 ${dy}) rotate(${t} 98 62)`} />
      </g>
      <path className="glifo-corpo" d="M42 28 H88 V84 L76 96 H32 V38 Z" />
      <path className="glifo-antena" d="M60 28 V16 M54 12 H66 V18 H54 Z" fill="none" strokeWidth="4" />
      <g className="glifo-olhos">
        {mood === "festa" ? (
          <path d="M43 58 L48 52 L53 58 M67 58 L72 52 L77 58" fill="none" strokeWidth="5" />
        ) : mood === "pensativo" ? (
          <>
            <rect x="46" y="46" width="9" height="9" />
            <rect x="70" y="46" width="9" height="9" />
          </>
        ) : (
          <>
            <rect x="43" y="49" width="9" height="13" />
            <rect x="68" y="49" width="9" height="13" />
          </>
        )}
      </g>
      <path
        className="glifo-boca"
        fill="none"
        strokeWidth="5"
        d={mood === "triste" ? "M48 80 L54 74 H66 L72 80" : mood === "pensativo" ? "M52 76 H66" : mood === "festa" ? "M46 68 L52 78 H68 L74 68 Z" : "M48 72 L54 78 H66 L72 72"}
      />
    </svg>
  );
}
