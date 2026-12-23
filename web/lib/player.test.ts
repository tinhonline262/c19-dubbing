import assert from "node:assert/strict";
import { test } from "node:test";
import { createPlayer, getReadyMs, isDubbed, isWaiting, MAX_WAIT_MS, reducePlayer, TICK_MS } from "./player.ts";
import type { PlayerAction, PlayerState } from "./player.ts";

const DURATION_MS = 46_000;

const apply = (state: PlayerState, ...actions: PlayerAction[]) => actions.reduce(reducePlayer, state);
const tickFor = (state: PlayerState, ms: number) =>
  apply(state, ...Array.from({ length: ms / TICK_MS }, () => ({ type: "tick" }) as const));

const playUntilBlocked = () => {
  const state = apply(createPlayer(DURATION_MS), { type: "setDubState", dubState: "PROCESSING" });
  return apply(state, { type: "seek", positionMs: getReadyMs(state) }, { type: "togglePlay" });
};

test("tới chỗ chưa xong thì đứng chờ liền 5 giây rồi phát tiếng gốc", () => {
  const start = playUntilBlocked();
  const waiting = tickFor(start, MAX_WAIT_MS - TICK_MS);
  assert.equal(waiting.positionMs, start.positionMs);
  assert.ok(isWaiting(waiting));

  const resumed = tickFor(waiting, 1000);
  assert.ok(resumed.positionMs > start.positionMs);
  assert.ok(!isWaiting(resumed));
  assert.ok(!isDubbed(resumed));
});

test("có đoạn mới thì về lại tiếng Anh, xử lý hết thì thành READY", () => {
  const resumed = tickFor(playUntilBlocked(), 9500);
  assert.ok(isDubbed(resumed));
  assert.equal(tickFor(resumed, 60_000).dubState, "READY");
});

test("mất máy chủ thì phát tiếng gốc, không dừng", () => {
  const state = apply(createPlayer(DURATION_MS), { type: "setDubState", dubState: "OFFLINE" }, { type: "togglePlay" });
  const later = tickFor(state, 2000);
  assert.equal(later.positionMs, 2000);
  assert.ok(!isDubbed(later));
});

test("hết bài thì dừng, bấm phát lại thì về đầu", () => {
  const state = apply(createPlayer(DURATION_MS), { type: "seek", positionMs: DURATION_MS - 200 }, { type: "togglePlay" });
  const ended = tickFor(state, 1000);
  assert.equal(ended.isPlaying, false);
  assert.equal(ended.positionMs, DURATION_MS);
  assert.equal(apply(ended, { type: "togglePlay" }).positionMs, 0);
});
