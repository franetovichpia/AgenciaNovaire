import type { Locale } from "@/i18n/config";

// Banderas en SVG (los emojis de banderas no se ven en Windows).
// Simplificadas para que se lean bien a 20 px.

function Argentina() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-full w-full">
      <rect width="30" height="20" fill="#74acdf" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <circle cx="15" cy="10" r="2.1" fill="#f6b40e" stroke="#85340a" strokeWidth="0.35" />
    </svg>
  );
}

function UnitedStates() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-full w-full">
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
      {[
        [2.2, 2], [5.4, 2], [8.6, 2], [11, 2],
        [3.8, 4.4], [7, 4.4], [10.2, 4.4],
        [2.2, 6.8], [5.4, 6.8], [8.6, 6.8], [11, 6.8],
        [3.8, 9.2], [7, 9.2], [10.2, 9.2],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.55" fill="#fff" />
      ))}
    </svg>
  );
}

function Brazil() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-full w-full">
      <rect width="30" height="20" fill="#009c3b" />
      <polygon points="15,2.2 27.4,10 15,17.8 2.6,10" fill="#ffdf00" />
      <circle cx="15" cy="10" r="4.4" fill="#002776" />
      <path d="M10.8 9.2 Q15 7.6 19.2 10.6" stroke="#fff" strokeWidth="0.8" fill="none" />
    </svg>
  );
}

const flags: Record<Locale, () => React.JSX.Element> = {
  es: Argentina,
  en: UnitedStates,
  pt: Brazil,
};

export function Flag({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const Svg = flags[locale];
  return (
    <span
      className={`inline-block h-[14px] w-[21px] shrink-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.12)] ${className}`}
    >
      <Svg />
    </span>
  );
}
