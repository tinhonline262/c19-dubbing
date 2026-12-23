/** Giả lập một job trên ba máy xử lý; mỗi nhịp là một giây của hệ thống. */

export const PHASES = [
  { id: "SPLITTING", label: "Tách đoạn" },
  { id: "TRANSCRIBING", label: "Chép lời" },
  { id: "TRANSLATING", label: "Dịch" },
  { id: "SYNTHESIZING", label: "Đọc tiếng Anh" },
  { id: "MUXING", label: "Ghép" },
  { id: "DONE", label: "Xong" },
] as const;

export type Phase = (typeof PHASES)[number]["id"] | "FAILED";

export interface Segment {
  status: "queued" | "leased" | "done";
  attempt: number;
  elapsed: number;
  leaseLeft: number;
}

export interface Worker {
  name: string;
  online: boolean;
  segment: number | null;
}

export interface LogLine {
  id: number;
  clock: number;
  tone: "info" | "warn" | "ok";
  text: string;
}

export interface SimulationState {
  clock: number;
  phase: Phase;
  phaseElapsed: number;
  segments: Segment[];
  workers: Worker[];
  log: LogLine[];
}

export const LEASE_SECONDS = 30;
export const MAX_ATTEMPTS = 3;
const HEARTBEAT_SECONDS = 10;
const SEGMENT_COUNT = 10;
const LOG_LIMIT = 40;
const RESTART_SECONDS = 24;

const SERIAL_SECONDS = { SPLITTING: 7, TRANSLATING: 10, MUXING: 6 } as const;
export const WORK_SECONDS = { TRANSCRIBING: 5, SYNTHESIZING: 22 } as const;

export function isParallel(phase: Phase): phase is keyof typeof WORK_SECONDS {
  return phase in WORK_SECONDS;
}

function queueSegments(): Segment[] {
  return Array.from({ length: SEGMENT_COUNT }, () => ({ status: "queued", attempt: 1, elapsed: 0, leaseLeft: 0 }));
}

function appendLog(state: SimulationState, tone: LogLine["tone"], text: string): void {
  const id = (state.log.at(-1)?.id ?? 0) + 1;
  state.log = [...state.log, { id, clock: state.clock, tone, text }].slice(-LOG_LIMIT);
}

function enterPhase(state: SimulationState, phase: Phase): void {
  state.phase = phase;
  state.phaseElapsed = 0;
  if (isParallel(phase)) {
    state.segments = queueSegments();
  }
  appendLog(state, phase === "DONE" ? "ok" : phase === "FAILED" ? "warn" : "info", `job → ${phase}`);
}

export function createSimulation(workers?: readonly Worker[]): SimulationState {
  return {
    clock: 0,
    phase: "SPLITTING",
    phaseElapsed: 0,
    segments: queueSegments(),
    workers: ["laptop-2", "laptop-3", "laptop-4"].map((name, index) => ({
      name,
      online: workers?.[index]?.online ?? true,
      segment: null,
    })),
    log: [{ id: 1, clock: 0, tone: "info", text: "nhận bai-giang.mp4, 5 phút, 10 đoạn" }],
  };
}

export function toggleWorker(previous: SimulationState, index: number): SimulationState {
  const state = { ...previous };
  state.workers = previous.workers.map((worker, i) =>
    i === index ? { ...worker, online: !worker.online, segment: null } : worker,
  );
  const worker = state.workers[index];
  if (worker) {
    appendLog(state, worker.online ? "ok" : "warn", `${worker.name} ${worker.online ? "đã nối lại" : "mất kết nối"}`);
  }
  return state;
}

function advanceSegments(state: SimulationState, workSeconds: number): void {
  const segments = state.segments.map((segment) => ({ ...segment }));
  const workers = state.workers.map((worker) => ({ ...worker }));
  state.segments = segments;
  state.workers = workers;

  segments.forEach((segment, index) => {
    if (segment.status !== "leased") {
      return;
    }
    segment.leaseLeft -= 1;
    const holder = workers.find((worker) => worker.segment === index);
    if (holder) {
      segment.elapsed += 1;
      if (segment.elapsed >= workSeconds) {
        segment.status = "done";
        holder.segment = null;
        appendLog(state, "ok", `${holder.name} xong đoạn ${index + 1}`);
      } else if (segment.leaseLeft <= LEASE_SECONDS - HEARTBEAT_SECONDS) {
        segment.leaseLeft = LEASE_SECONDS;
      }
    } else if (segment.leaseLeft <= 0) {
      segment.status = "queued";
      segment.attempt += 1;
      segment.elapsed = 0;
      appendLog(state, "warn", `đoạn ${index + 1} hết hạn mượn, trả về hàng đợi`);
    }
  });

  for (const worker of workers) {
    if (!worker.online || worker.segment !== null) {
      continue;
    }
    const index = segments.findIndex((segment) => segment.status === "queued");
    const segment = segments[index];
    if (!segment) {
      break;
    }
    segment.status = "leased";
    segment.leaseLeft = LEASE_SECONDS;
    worker.segment = index;
    const retry = segment.attempt > 1 ? `, lần ${segment.attempt}` : "";
    appendLog(state, "info", `${worker.name} mượn đoạn ${index + 1}${retry}`);
  }
}

export function tick(previous: SimulationState): SimulationState {
  const state = { ...previous, clock: previous.clock + 1, phaseElapsed: previous.phaseElapsed + 1 };

  if (state.phase === "DONE" || state.phase === "FAILED") {
    return state.phaseElapsed >= RESTART_SECONDS ? createSimulation(state.workers) : state;
  }
  if (isParallel(state.phase)) {
    advanceSegments(state, WORK_SECONDS[state.phase]);
    if (state.segments.some((segment) => segment.attempt > MAX_ATTEMPTS)) {
      state.workers = state.workers.map((worker) => ({ ...worker, segment: null }));
      enterPhase(state, "FAILED");
    } else if (state.segments.every((segment) => segment.status === "done")) {
      enterPhase(state, state.phase === "TRANSCRIBING" ? "TRANSLATING" : "MUXING");
    }
    return state;
  }
  if (state.phaseElapsed >= SERIAL_SECONDS[state.phase]) {
    const next = { SPLITTING: "TRANSCRIBING", TRANSLATING: "SYNTHESIZING", MUXING: "DONE" } as const;
    enterPhase(state, next[state.phase]);
  }
  return state;
}
