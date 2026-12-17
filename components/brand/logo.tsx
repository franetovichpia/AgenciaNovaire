type LogoProps = {
  /** "stack": studio arriba y novaire abajo, como el logo original. "inline": en una línea. */
  variant?: "stack" | "inline";
  /** Muestra la línea "EST. Digital Studio 2025" (solo en stack). */
  tagline?: boolean;
  className?: string;
};

export function Logo({
  variant = "stack",
  tagline = false,
  className = "",
}: LogoProps) {
  if (variant === "inline") {
    return (
      <span
        className={`inline-flex items-baseline gap-[0.22em] font-serif leading-none ${className}`}
        aria-label="Studio Novaire"
      >
        <span className="font-black italic tracking-[-0.03em]">studio</span>
        <span className="font-normal tracking-[-0.02em]">novaire</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex flex-col font-serif leading-[0.82] ${className}`}
      aria-label="Studio Novaire"
    >
      <span className="font-black italic tracking-[-0.03em]">studio</span>
      <span className="pl-[0.62em] font-normal tracking-[-0.02em]">novaire</span>
      {tagline ? (
        <span className="mt-[0.55em] pl-[1.05em] font-sans text-[0.13em] font-medium uppercase not-italic leading-none tracking-[0.32em] opacity-70">
          Est. Digital Studio 2025
        </span>
      ) : null}
    </span>
  );
}
