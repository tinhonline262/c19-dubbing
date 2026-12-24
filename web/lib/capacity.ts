/** Mô hình thời gian xử lý trong docs/design.md, mục "Cách tính thời gian một job". */

export interface Voice {
  id: string;
  label: string;
  /** Thời gian đọc chia cho thời lượng âm thanh, đo trên 1 luồng CPU. */
  synthesisRtf: number;
}

export const VOICES = [
  { id: "piper", label: "Piper", synthesisRtf: 0.14 },
  { id: "kokoro", label: "Kokoro", synthesisRtf: 1.3 },
] as const satisfies readonly Voice[];

const TRANSCRIPTION_RTF = 0.04;
const SPEECH_RATIO = 0.8;
const SEGMENT_SECONDS = 30;

export interface JobEstimate {
  /** Tách, chờ bản dịch đầu tiên, viết ngắn, ghép: không chia được. */
  serialSeconds: number;
  /** Chép lời và đọc: chia được cho nhiều máy. */
  parallelSeconds: number;
  totalSeconds: number;
}

export function estimateJob(videoMinutes: number, synthesisRtf: number, workers: number): JobEstimate {
  // Đường thẳng qua hai mốc đã tính trong thiết kế: 5 phút là 12,1 giây, 30 phút là 21,4 giây.
  const serialSeconds = 10.24 + 0.372 * videoMinutes;
  const segments = Math.ceil((videoMinutes * 60) / SEGMENT_SECONDS);
  const rounds = Math.ceil(segments / workers);
  const parallelSeconds = rounds * SEGMENT_SECONDS * (TRANSCRIPTION_RTF + SPEECH_RATIO * synthesisRtf);
  return { serialSeconds, parallelSeconds, totalSeconds: serialSeconds + parallelSeconds };
}
