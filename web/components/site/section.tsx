import type { ReactNode } from "react";
import { WordReveal } from "@/components/effects/word-reveal";
import { TextScramble } from "@/components/effects/text-scramble";
import { cn } from "@/lib/cn";

const TONES = {
  plain: "",
  /** Quầng xanh ở một góc. */
  glowLeft: "bg-[radial-gradient(60rem_36rem_at_10%_30%,color-mix(in_srgb,var(--color-accent-deep)_60%,transparent),transparent)]",
  glowRight: "bg-[radial-gradient(60rem_36rem_at_90%_40%,color-mix(in_srgb,var(--color-accent-deep)_60%,transparent),transparent)]",
  /** Màu xanh dâng lên ở cuối phần, phủ kín, rồi rút xuống ở phần sau. */
  rise: "bg-linear-to-b from-transparent to-accent-deep",
  flood: "bg-accent-deep",
  fall: "bg-linear-to-b from-accent-deep to-transparent",
} as const;

interface SectionProps {
  tone?: keyof typeof TONES;
  children: ReactNode;
  className?: string;
}

/** Nhãn mono trên mỗi khối. */
export function Eyebrow({ text }: { text: string }) {
  return (
    <p className="eyebrow text-accent-fg">
      <TextScramble text={text} />
    </p>
  );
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
  /** Nhãn ngắn phía trên tiêu đề. */
  eyebrow: string;
  title: string;
  /** Cụm từ trong tiêu đề được phát sáng. */
  highlight?: string;
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({ eyebrow, title, highlight, children, className }: HeadingProps) {
  return (
    <div className={cn("frame-pad grid content-start gap-3.5 py-14 md:py-20", className)}>
      <Eyebrow text={eyebrow} />
      <h2 className="max-w-[34ch] text-title">
        <WordReveal text={title} highlight={highlight} />
      </h2>
      {children && (
        <div data-reveal className="max-w-[62ch] text-lead text-white/75">
          {children}
        </div>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, highlight, children }: HeadingProps) {
  return (
    <section className="border-b bg-[radial-gradient(56rem_26rem_at_50%_-6rem,var(--color-accent-deep),transparent)]">
      <div className="frame">
        <div className="frame-pad grid gap-4 pt-20 pb-14 md:pt-28 md:pb-16">
          <Eyebrow text={eyebrow} />
          <h1 className="max-w-[24ch] text-display">
            <TextScramble text={title} highlight={highlight} />
          </h1>
          <div className="max-w-[62ch] text-lead text-white/80">{children}</div>
        </div>
      </div>
    </section>
  );
}
