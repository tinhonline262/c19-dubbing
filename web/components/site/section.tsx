import type { ReactNode } from "react";
import { TextReveal } from "@/components/effects/text-reveal";
import { TextScramble } from "@/components/effects/text-scramble";
import { cn } from "@/lib/cn";

const TONES = {
  plain: "",
  /** Quầng xanh ở một góc. */
  glowLeft: "bg-[radial-gradient(60rem_36rem_at_10%_30%,color-mix(in_srgb,var(--color-flood)_60%,transparent),transparent)]",
  glowRight: "bg-[radial-gradient(60rem_36rem_at_90%_40%,color-mix(in_srgb,var(--color-flood)_60%,transparent),transparent)]",
  /** Màu xanh dâng lên ở cuối phần, phủ kín, rồi rút xuống ở phần sau. */
  rise: "bg-linear-to-b from-transparent to-flood",
  flood: "bg-flood",
  fall: "bg-linear-to-b from-flood to-transparent",
} as const;

interface SectionProps {
  tone?: keyof typeof TONES;
  children: ReactNode;
  className?: string;
}

/** Một dải nội dung trong khung hai viền; đường kẻ dưới chạy hết chiều ngang màn hình. */
export function Section({ tone = "plain", children, className }: SectionProps) {
  return (
    <section className={cn("border-b", TONES[tone])}>
      <div className={cn("frame", className)}>{children}</div>
    </section>
  );
}

interface HeadingProps {
  title: string;
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({ title, children, className }: HeadingProps) {
  return (
    <div className={cn("frame-pad grid gap-5 py-16 md:py-24", className)}>
      <h2 className="max-w-[22ch] text-title">
        <TextReveal text={title} />
      </h2>
      {children && (
        <div data-reveal className="max-w-[62ch] text-lg leading-relaxed text-muted">
          {children}
        </div>
      )}
    </div>
  );
}

export function PageHero({ title, children }: HeadingProps) {
  return (
    <section className="border-b bg-linear-to-b from-flood to-transparent">
      <div className="frame">
        <div className="frame-pad grid gap-6 pt-24 pb-16 md:pt-36 md:pb-20">
          <h1 className="max-w-[18ch] text-display">
            <TextScramble text={title} />
          </h1>
          <div className="max-w-[62ch] text-lg leading-relaxed text-white/80">{children}</div>
        </div>
      </div>
    </section>
  );
}
