import assert from "node:assert/strict";
import { test } from "node:test";
import { createSimulation, LEASE_SECONDS, tick, toggleWorker, type SimulationState } from "./simulation.ts";

function advanceUntil(state: SimulationState, isReached: (state: SimulationState) => boolean): SimulationState {
  for (let i = 0; i < 1000; i++) {
    if (isReached(state)) {
      return state;
    }
    state = tick(state);
  }
  throw new Error("không đạt trạng thái mong đợi sau 1000 nhịp");
}

const isSynthesizing = (state: SimulationState) =>
  state.phase === "SYNTHESIZING" && state.workers.every((worker) => worker.segment !== null);

test("ba máy làm xong job, không giao lại đoạn nào", () => {
  const done = advanceUntil(createSimulation(), (state) => state.phase === "DONE");
  assert.ok(done.segments.every((segment) => segment.status === "done" && segment.attempt === 1));
});

test("máy mất kết nối thì đoạn của nó hết hạn, được giao lại và job vẫn xong", () => {
  const running = advanceUntil(createSimulation(), isSynthesizing);
  const lost = running.workers[1]?.segment ?? -1;
  const off = toggleWorker(running, 1);

  const requeued = advanceUntil(off, (state) => state.segments[lost]?.attempt === 2);
  assert.ok(requeued.clock - off.clock <= LEASE_SECONDS);
  assert.equal(requeued.workers[1]?.segment, null);

  const done = advanceUntil(requeued, (state) => state.phase === "DONE");
  assert.equal(done.segments[lost]?.attempt, 2);
});

test("không còn máy nào thì job chờ, có máy lại thì chạy tiếp", () => {
  let state = advanceUntil(createSimulation(), isSynthesizing);
  state = [0, 1, 2].reduce(toggleWorker, state);
  for (let i = 0; i < 200; i++) {
    state = tick(state);
  }
  assert.equal(state.phase, "SYNTHESIZING");
  assert.ok(state.segments.every((segment) => segment.status !== "leased"));
  assert.equal(advanceUntil(toggleWorker(state, 0), (s) => s.phase === "DONE").phase, "DONE");
});

test("một đoạn hỏng quá ba lần thì job FAILED", () => {
  let state = [1, 2].reduce(toggleWorker, createSimulation());
  for (let attempt = 1; attempt <= 3; attempt++) {
    state = advanceUntil(state, (s) => s.segments[0]?.status === "leased" && s.workers[0]?.segment === 0);
    state = toggleWorker(state, 0);
    state = advanceUntil(state, (s) => s.phase === "FAILED" || s.segments[0]?.status === "queued");
    state = toggleWorker(state, 0);
  }
  assert.equal(state.phase, "FAILED");
});
