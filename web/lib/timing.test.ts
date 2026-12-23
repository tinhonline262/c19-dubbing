import assert from "node:assert/strict";
import { test } from "node:test";
import { fitUtterances } from "./timing.ts";

const utterance = (id: string, startMs: number, chars: number) => ({
  id,
  startMs,
  endMs: startMs + 1000,
  source: "",
  target: "x".repeat(chars),
});

test("câu ngắn giữ nguyên tốc độ và không lệch", () => {
  const [first] = fitUtterances([utterance("a", 0, 10)], 5000, 10);
  assert.equal(first?.speed, 1);
  assert.equal(first?.driftMs, 0);
  assert.equal(first?.dubEndMs, 1000);
});

test("câu dài chỉ tăng tốc tới 1,25 lần rồi đẩy câu sau", () => {
  const [long, next] = fitUtterances([utterance("a", 0, 30), utterance("b", 2100, 5)], 10_000, 10);
  assert.equal(long?.speed, 1.25);
  assert.equal(long?.dubEndMs, 2400);
  assert.equal(next?.dubStartMs, 2450);
  assert.equal(next?.driftMs, 350);
});

test("độ lệch hết sau khoảng im lặng", () => {
  const fitted = fitUtterances(
    [utterance("a", 0, 30), utterance("b", 2100, 5), utterance("c", 6000, 5)],
    10_000,
    10,
  );
  assert.equal(fitted[2]?.driftMs, 0);
});
