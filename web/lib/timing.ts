/** Khớp lời với hình theo docs/design.md, mục "Cách tính chỗ trống cho một câu". */

export interface Utterance {
  id: string;
  startMs: number;
  endMs: number;
  source: string;
  target: string;
}

export interface FittedUtterance extends Utterance {
  slotMs: number;
  speed: number;
  dubStartMs: number;
  dubEndMs: number;
  driftMs: number;
}

const SLOT_MARGIN_MS = 100;
const GAP_MS = 50;
export const MAX_SPEED = 1.25;

export function fitUtterances(
  utterances: readonly Utterance[],
  videoMs: number,
  charsPerSecond: number,
): FittedUtterance[] {
  let previousEndMs = -GAP_MS;
  return utterances.map((utterance, index) => {
    const nextStartMs = utterances[index + 1]?.startMs ?? videoMs;
    const slotMs = nextStartMs - utterance.startMs - SLOT_MARGIN_MS;
    const spokenMs = (utterance.target.length / charsPerSecond) * 1000;
    const speed = Math.min(Math.max(spokenMs / slotMs, 1), MAX_SPEED);
    const dubStartMs = Math.max(utterance.startMs, previousEndMs + GAP_MS);
    const dubEndMs = dubStartMs + spokenMs / speed;
    previousEndMs = dubEndMs;
    return { ...utterance, slotMs, speed, dubStartMs, dubEndMs, driftMs: dubStartMs - utterance.startMs };
  });
}
