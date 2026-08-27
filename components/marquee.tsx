type MarqueeProps = {
  items: readonly string[];
  reverse?: boolean;
};

export function Marquee({ items, reverse = false }: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div className="marquee-shell">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {row.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-6 px-8 text-xs font-semibold uppercase tracking-[0.28em] text-black/55 sm:px-10"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]/45" />
          </div>
        ))}
      </div>
    </div>
  );
}
