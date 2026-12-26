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
/** Độ dài trung bình của một nhóm câu giao đi đọc. */
const SPEECH_GROUP_SECONDS = 10;

export interface JobEstimate {
  /** Tách, chờ bản dịch đầu tiên, viết ngắn, ghép: không chia được. */
  serialSeconds: number;
  /** Chép lời và đọc: chia được cho nhiều máy. */
  parallelSeconds: number;
  totalSeconds: number;
}

export function estimateJob(videoMinutes: number, synthesisRtf: number, workers: number): JobEstimate {
  // Đường thẳng qua hai mốc đã tính trong thiết kế: 5 phút là 4,6 giây, 30 phút là 13,9 giây.
  const serialSeconds = 2.74 + 0.372 * videoMinutes;
  const videoSeconds = videoMinutes * 60;
  const segments = Math.ceil(videoSeconds / SEGMENT_SECONDS);
  const speechGroups = Math.ceil((videoSeconds * SPEECH_RATIO) / SPEECH_GROUP_SECONDS);
  const parallelSeconds =
    Math.ceil(segments / workers) * SEGMENT_SECONDS * TRANSCRIPTION_RTF +
    Math.ceil(speechGroups / workers) * SPEECH_GROUP_SECONDS * synthesisRtf;
  return { serialSeconds, parallelSeconds, totalSeconds: serialSeconds + parallelSeconds };
}
