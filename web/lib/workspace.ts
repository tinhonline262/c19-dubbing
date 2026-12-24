/**
 * Dữ liệu mẫu của dashboard và cách nó tiến triển. Trạng thái job và giới hạn theo docs/design.md.
 * Khi máy điều phối có REST và SSE thì thay sampleJobs và tickJobs bằng dữ liệu từ đó.
 */

export type JobState =
  | "UPLOADED"
  | "SPLITTING"
  | "TRANSCRIBING"
  | "TRANSLATING"
  | "SYNTHESIZING"
  | "PLAYABLE"
  | "MUXING"
  | "DONE"
  | "DEGRADED"
  | "FAILED";

export interface Job {
  id: string;
  title: string;
  durationSeconds: number;
  sizeMb: number;
  voice: string;
  createdAt: string;
  state: JobState;
  transcribedSegments: number;
  synthesizedSegments: number;
}

export interface WorkerInfo {
  name: string;
  isOnline: boolean;
  threads: number;
  capabilities: readonly string[];
  completedSegments: number;
}

export const LIMITS = { activeJobs: 2, fileMb: 500, videoMinutes: 35, retentionDays: 7 } as const;

const SEGMENT_SECONDS = 30;

const STATE_LABELS: Record<JobState, string> = {
  UPLOADED: "Chờ tới lượt",
  SPLITTING: "Tách đoạn",
  TRANSCRIBING: "Chép lời",
  TRANSLATING: "Dịch",
  SYNTHESIZING: "Đọc tiếng Anh",
  PLAYABLE: "Đọc tiếng Anh, xem được",
  MUXING: "Ghép video",
  DONE: "Xong",
  DEGRADED: "Chưa dịch được",
  FAILED: "Lỗi",
};

export const sampleJobs: readonly Job[] = [
  {
    id: "job-1042",
    title: "Mạng máy tính, buổi 4: định tuyến",
    durationSeconds: 1500,
    sizeMb: 412,
    voice: "Kokoro",
    createdAt: "2026-12-23T08:40:00+07:00",
    state: "PLAYABLE",
    transcribedSegments: 50,
    synthesizedSegments: 18,
  },
  {
    id: "job-1041",
    title: "Hệ điều hành: lập lịch tiến trình",
    durationSeconds: 540,
    sizeMb: 168,
    voice: "Piper",
    createdAt: "2026-12-23T08:31:00+07:00",
    state: "TRANSCRIBING",
    transcribedSegments: 6,
    synthesizedSegments: 0,
  },
  {
    id: "job-1040",
    title: "Cơ sở dữ liệu: chỉ mục B-tree",
    durationSeconds: 720,
    sizeMb: 226,
    voice: "Kokoro",
    createdAt: "2026-12-23T08:52:00+07:00",
    state: "UPLOADED",
    transcribedSegments: 0,
    synthesizedSegments: 0,
  },
  {
    id: "job-1038",
    title: "Lập trình Java: luồng ảo",
    durationSeconds: 810,
    sizeMb: 251,
    voice: "Kokoro",
    createdAt: "2026-12-22T16:05:00+07:00",
    state: "DEGRADED",
    transcribedSegments: 27,
    synthesizedSegments: 0,
  },
  {
    id: "job-1035",
    title: "Vì sao TCP là giao thức tin cậy",
    durationSeconds: 46,
    sizeMb: 15,
    voice: "Kokoro",
    createdAt: "2026-12-22T09:20:00+07:00",
    state: "DONE",
    transcribedSegments: 2,
    synthesizedSegments: 2,
  },
  {
    id: "job-1031",
    title: "Toán rời rạc: đồ thị phẳng",
    durationSeconds: 1140,
    sizeMb: 348,
    voice: "Piper",
    createdAt: "2026-12-21T14:48:00+07:00",
    state: "DONE",
    transcribedSegments: 38,
    synthesizedSegments: 38,
  },
];

export const sampleWorkers: readonly WorkerInfo[] = [
  { name: "laptop-2", isOnline: true, threads: 1, capabilities: ["vi", "en-ljspeech", "en-kokoro"], completedSegments: 214 },
  { name: "laptop-3", isOnline: true, threads: 1, capabilities: ["vi", "en-ljspeech", "en-kokoro"], completedSegments: 198 },
  { name: "laptop-4", isOnline: false, threads: 1, capabilities: ["vi", "en-ljspeech"], completedSegments: 87 },
];

/** Bài có sẵn lời để xem bảng câu và tải phụ đề. */
export const TRANSCRIPT_JOB_ID = "job-1035";

export function getStateLabel(state: JobState): string {
  return STATE_LABELS[state];
}

export function countSegments(job: Job): number {
  return Math.ceil(job.durationSeconds / SEGMENT_SECONDS);
}

export function isRunning(job: Job): boolean {
  return !["UPLOADED", "DONE", "DEGRADED", "FAILED"].includes(job.state);
}

/** Phần tiếng Anh đã nghe được, giây. */
export function getReadySeconds(job: Job): number {
  return Math.min(job.synthesizedSegments * SEGMENT_SECONDS, job.durationSeconds);
}

/** Tiến độ chung từ 0 tới 1; đọc tiếng Anh là khâu dài nhất nên chiếm nhiều nhất. */
export function getProgress(job: Job): number {
  const segments = countSegments(job);
  const transcribed = 0.2 * (job.transcribedSegments / segments);
  const synthesized = 0.6 * (job.synthesizedSegments / segments);
  const fixedParts: Record<JobState, number> = {
    UPLOADED: 0,
    SPLITTING: 0.02,
    TRANSCRIBING: 0.05,
    TRANSLATING: 0.08,
    SYNTHESIZING: 0.12,
    PLAYABLE: 0.12,
    MUXING: 0.16,
    DONE: 0.2,
    DEGRADED: 0.05,
    FAILED: 0,
  };
  return fixedParts[job.state] + transcribed + synthesized;
}

function advance(job: Job): Job {
  const segments = countSegments(job);
  switch (job.state) {
    case "SPLITTING":
      return { ...job, state: "TRANSCRIBING" };
    case "TRANSCRIBING": {
      const transcribedSegments = Math.min(job.transcribedSegments + 2, segments);
      return { ...job, transcribedSegments, state: transcribedSegments === segments ? "TRANSLATING" : job.state };
    }
    case "TRANSLATING":
      return { ...job, state: "SYNTHESIZING" };
    case "SYNTHESIZING":
    case "PLAYABLE": {
      const synthesizedSegments = Math.min(job.synthesizedSegments + 1, segments);
      return { ...job, synthesizedSegments, state: synthesizedSegments === segments ? "MUXING" : "PLAYABLE" };
    }
    case "MUXING":
      return { ...job, state: "DONE" };
    default:
      return job;
  }
}

/** Tiến mọi job một nhịp; job chờ lâu nhất được bắt đầu khi còn chỗ. */
export function tickJobs(jobs: readonly Job[]): Job[] {
  const next = jobs.map(advance);
  const waiting = next.filter((job) => job.state === "UPLOADED").sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const freeSlots = LIMITS.activeJobs - next.filter(isRunning).length;
  const started = new Set(waiting.slice(0, Math.max(freeSlots, 0)).map((job) => job.id));
  return next.map((job) =>
    // Đã có lời Việt thì vào thẳng khâu dịch, không chép lại.
    started.has(job.id) ? { ...job, state: job.transcribedSegments > 0 ? "TRANSLATING" : "SPLITTING" } : job,
  );
}

/** Dịch lại một job dừng ở DEGRADED; xếp hàng như job mới. */
export function retryJob(jobs: readonly Job[], id: string): Job[] {
  return jobs.map((job) => (job.id === id && job.state === "DEGRADED" ? { ...job, state: "UPLOADED" } : job));
}
