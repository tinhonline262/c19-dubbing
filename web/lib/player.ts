/** Trạng thái trình xem theo docs/extension.md, mục "Ba trạng thái của một bài giảng". */

export type DubState = "READY" | "PROCESSING" | "NONE" | "OFFLINE";

export const TICK_MS = 100;
export const MAX_WAIT_MS = 5000;
/** Tiếng Anh về theo từng đoạn, không tăng liên tục. */
const SEGMENT_MS = 8000;
const INITIAL_PROCESSED_MS = 8000;
/** Hơi chậm hơn tốc độ xem, nên người xem có lúc phải chờ đoạn kế tiếp. */
const PROCESSING_RATE = 0.9;

export interface PlayerState {
  durationMs: number;
  dubState: DubState;
  isPlaying: boolean;
  isDubEnabled: boolean;
  positionMs: number;
  processedMs: number;
  waitedMs: number;
}

export type PlayerAction =
  | { type: "tick" }
  | { type: "togglePlay" }
  | { type: "toggleDub" }
  | { type: "seek"; positionMs: number }
  | { type: "setDubState"; dubState: DubState };

export function createPlayer(durationMs: number): PlayerState {
  return {
    durationMs,
    dubState: "READY",
    isPlaying: false,
    isDubEnabled: true,
    positionMs: 0,
    processedMs: durationMs,
    waitedMs: 0,
  };
}

/** Phần tiếng Anh nghe được: chỉ tính các đoạn đã xong trọn vẹn. */
export function getReadyMs(state: PlayerState): number {
  return state.dubState === "READY" ? state.durationMs : Math.floor(state.processedMs / SEGMENT_MS) * SEGMENT_MS;
}

export function isDubbed(state: PlayerState): boolean {
  return state.isDubEnabled && (state.dubState === "READY" || state.positionMs < getReadyMs(state));
}

export function isWaiting(state: PlayerState): boolean {
  return state.isPlaying && state.waitedMs > 0 && state.waitedMs < MAX_WAIT_MS;
}

function tick(previous: PlayerState): PlayerState {
  const state = { ...previous };
  if (state.dubState === "PROCESSING") {
    state.processedMs = Math.min(state.processedMs + TICK_MS * PROCESSING_RATE, state.durationMs);
    if (state.processedMs === state.durationMs) {
      state.dubState = "READY";
    }
  }
  if (!state.isPlaying) {
    return state;
  }
  // Tới chỗ chưa xong thì dừng chờ tối đa 5 giây, rồi phát tiếp bằng tiếng gốc.
  const isBlocked = state.dubState === "PROCESSING" && state.isDubEnabled && !isDubbed(state);
  if (isBlocked && state.waitedMs < MAX_WAIT_MS) {
    state.waitedMs += TICK_MS;
    return state;
  }
  state.waitedMs = isBlocked ? state.waitedMs : 0;
  state.positionMs = Math.min(state.positionMs + TICK_MS, state.durationMs);
  state.isPlaying = state.positionMs < state.durationMs;
  return state;
}

export function reducePlayer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case "tick":
      return tick(state);
    case "togglePlay":
      return {
        ...state,
        isPlaying: !state.isPlaying,
        positionMs: state.positionMs >= state.durationMs ? 0 : state.positionMs,
      };
    case "toggleDub":
      return { ...state, isDubEnabled: !state.isDubEnabled, waitedMs: 0 };
    case "seek":
      return { ...state, positionMs: action.positionMs, waitedMs: 0 };
    case "setDubState":
      return {
        ...state,
        dubState: action.dubState,
        processedMs: action.dubState === "PROCESSING" ? INITIAL_PROCESSED_MS : 0,
        waitedMs: 0,
      };
  }
}
