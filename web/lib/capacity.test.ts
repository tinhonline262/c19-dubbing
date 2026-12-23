import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateJob } from "./capacity.ts";

test("khớp bảng thời gian video 5 phút trong docs/design.md", () => {
  const table: [rtf: number, seconds: number[]][] = [
    [0.1, [53, 36, 33]],
    [0.26, [91, 56, 49]],
    [0.92, [250, 135, 112]],
  ];
  for (const [rtf, seconds] of table) {
    seconds.forEach((expected, index) => {
      const { totalSeconds } = estimateJob(5, rtf, index + 1);
      assert.ok(Math.abs(totalSeconds - expected) < 1, `RTF ${rtf}, ${index + 1} máy: ${totalSeconds}`);
    });
  }
});

test("khớp hình thời gian video 30 phút với Kokoro", () => {
  assert.equal((estimateJob(30, 0.92, 1).totalSeconds / 60).toFixed(1), "24.4");
  assert.equal((estimateJob(30, 0.92, 3).totalSeconds / 60).toFixed(1), "9.0");
});
