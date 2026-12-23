import type { FittedUtterance } from "./timing.ts";

export type SubtitleLanguage = "vi" | "en";

/** 3661042 → "01:01:01,042" */
function formatTimestamp(totalMs: number): string {
  const ms = Math.round(totalMs);
  const pad = (value: number, length = 2) => String(value).padStart(length, "0");
  return `${pad(Math.floor(ms / 3_600_000))}:${pad(Math.floor(ms / 60_000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
}

/** Phụ đề Việt theo mốc câu gốc, phụ đề Anh theo mốc tiếng đã lồng. */
export function toSrt(utterances: readonly FittedUtterance[], language: SubtitleLanguage): string {
  return utterances
    .map((utterance, index) => {
      const [startMs, endMs, text] =
        language === "vi"
          ? [utterance.startMs, utterance.endMs, utterance.source]
          : [utterance.dubStartMs, utterance.dubEndMs, utterance.target];
      return `${index + 1}\n${formatTimestamp(startMs)} --> ${formatTimestamp(endMs)}\n${text}\n`;
    })
    .join("\n");
}
