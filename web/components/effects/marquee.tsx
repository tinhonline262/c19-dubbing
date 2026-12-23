interface MarqueeProps {
  label: string;
  items: readonly string[];
}

/** Dải chữ chạy ngang, dừng khi rê chuột. Phỏng theo Marquee của motion-primitives-website (MIT). */
export function Marquee({ label, items }: MarqueeProps) {
  return (
    <div className="group overflow-hidden mask-x-from-80%">
      <div className="flex w-max animate-[marquee_16s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-label={label} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="border-r px-8 py-5 font-mono text-sm tracking-[0.08em] whitespace-nowrap uppercase text-white/80 md:px-10">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
