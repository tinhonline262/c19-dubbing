import { cn } from "@/lib/cn";
import { splitWords, type ScrambledWord } from "@/lib/scramble";

interface ScrambledWordsProps {
  text: string;
  /** Cụm từ trong text được phát sáng. */
  highlight?: string;
  /** Khung hình đang chạy; null là chữ thật đứng yên. */
  frame: ScrambledWord[] | null;
}

/** Chữ thật luôn nằm trong trang và giữ chỗ, nên trình đọc màn hình đọc đúng và dòng không nhảy. */
export function ScrambledWords({ text, highlight, frame }: ScrambledWordsProps) {
  return splitWords(text, highlight).map(({ word, isHighlighted }, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className={cn("relative inline-block", isHighlighted && "text-glow")}>
        <span className={frame ? "opacity-0" : undefined}>{word}</span>
        {frame && (
          <span aria-hidden="true" className="absolute inset-0 whitespace-nowrap">
            {frame[index]?.resolved}
            <span className="text-accent-fg">{frame[index]?.noise}</span>
          </span>
        )}
      </span>
    </span>
  ));
}
