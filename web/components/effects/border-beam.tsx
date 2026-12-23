/**
 * Vệt sáng chạy quanh viền của phần tử cha (cha cần relative). Phỏng theo BorderBeam của
 * motion-primitives-website (MIT).
 */
export function BorderBeam() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] border border-transparent mask-exclude [clip-path:inset(0)] [mask-clip:padding-box,border-box] [mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)]"
    >
      <span className="absolute aspect-square w-40 animate-[border-beam_9s_linear_infinite] bg-linear-to-l from-accent-ink via-accent to-transparent [offset-path:rect(0_auto_auto_0)]" />
    </span>
  );
}
