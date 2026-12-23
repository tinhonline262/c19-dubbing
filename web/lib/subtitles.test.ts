import assert from "node:assert/strict";
import { test } from "node:test";
import { toSrt } from "./subtitles.ts";

const utterance = {
  id: "u1",
  startMs: 3_661_042,
  endMs: 3_662_000,
  source: "Xin chào",
  target: "Hello",
  slotMs: 0,
  speed: 1,
  dubStartMs: 59_999.6,
  dubEndMs: 61_000,
  driftMs: 0,
};

test("ghi đúng định dạng SRT theo mốc của từng ngôn ngữ", () => {
  assert.equal(toSrt([utterance], "vi"), "1\n01:01:01,042 --> 01:01:02,000\nXin chào\n");
  assert.equal(toSrt([utterance], "en"), "1\n00:01:00,000 --> 00:01:01,000\nHello\n");
});
