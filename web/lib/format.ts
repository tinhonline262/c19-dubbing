/** 75 → "1:15" */
export function formatClock(totalSeconds: number): string {
  const seconds = Math.floor(totalSeconds);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Dưới hai phút thì ghi giây, dài hơn thì ghi phút. */
export function splitDuration(seconds: number): { value: number; decimals: number; unit: string } {
  return seconds < 120
    ? { value: Math.round(seconds), decimals: 0, unit: "giây" }
    : { value: seconds / 60, decimals: 1, unit: "phút" };
}
