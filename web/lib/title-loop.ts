import { scrambleLines, scrambleWords, type ScrambledWord } from "./scramble.ts";

/** Lần nhả đầu: cả câu nhiễu rồi hiện dần, dòng sau lâu hơn dòng trước một nhịp. */
const OPENING_MS = 900;
const OPENING_STEP_MS = 500;
export const HOLD_MS = 2500;
const RETRACT_MS = 700;
const RELEASE_MS = 1100;
/** Một lượt: câu này đứng yên rồi thu về, câu kia nhả ra. */
const TURN_MS = HOLD_MS + RETRACT_MS + RELEASE_MS;
/** Số ký tự nhiễu ở mép chữ khi thu về và khi nhả ra. */
const NOISY_EDGE = 4;

/** Các dòng của một câu; null là chữ thật đứng yên. */
type SentenceFrame = ScrambledWord[][] | null;

export interface TitleFrame {
  sentences: readonly [SentenceFrame, SentenceFrame];
  /** Còn bao lâu nữa mới phải vẽ lại; 0 là đang chạy. */
  restMs: number;
}

const lengthOf = (lines: readonly string[]) => lines.reduce((total, line) => total + line.length, 0);

/** Khung hình của vòng lặp hai câu: nhả câu đầu, rồi luân phiên thu câu đang hiện và nhả câu kia vào chỗ đó. */
export function titleFrame(elapsedMs: number, first: readonly string[], second: readonly string[]): TitleFrame {
  const hiddenSecond = scrambleLines(second, 0, 0);
  const openingMs = OPENING_MS + OPENING_STEP_MS * (first.length - 1);
  if (elapsedMs < openingMs) {
    const opening = first.map((line, index) =>
      scrambleWords(line, (elapsedMs / (OPENING_MS + OPENING_STEP_MS * index)) * line.length, line.length),
    );
    return { sentences: [opening, hiddenSecond], restMs: 0 };
  }

  const turnMs = (elapsedMs - openingMs) % TURN_MS;
  const isFirstLeaving = Math.floor((elapsedMs - openingMs) / TURN_MS) % 2 === 0;
  const [leavingLines, arrivingLines] = isFirstLeaving ? [first, second] : [second, first];
  let leaving: SentenceFrame = null;
  let arriving: SentenceFrame = scrambleLines(arrivingLines, 0, 0);
  if (turnMs >= HOLD_MS + RETRACT_MS) {
    const visible = ((turnMs - HOLD_MS - RETRACT_MS) / RELEASE_MS) * (lengthOf(arrivingLines) + NOISY_EDGE);
    leaving = scrambleLines(leavingLines, 0, 0);
    arriving = scrambleLines(arrivingLines, visible - NOISY_EDGE, visible);
  } else if (turnMs >= HOLD_MS) {
    const visible = lengthOf(leavingLines) * (1 - (turnMs - HOLD_MS) / RETRACT_MS);
    leaving = scrambleLines(leavingLines, visible - NOISY_EDGE, visible);
  }
  return {
    sentences: isFirstLeaving ? [leaving, arriving] : [arriving, leaving],
    restMs: Math.max(0, HOLD_MS - turnMs),
  };
}
