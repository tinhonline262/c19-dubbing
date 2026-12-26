import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateJob } from "./capacity.ts";

test("khớp bảng thời gian video 5 phút trong docs/design.md", () => {
  const table: [rtf: number, seconds: number[]][] = [
    [0.14, [50, 27, 21]],
    [1.3, [329, 167, 113]],
  ];
  for (const [rtf, seconds] of table) {
    seconds.forEach((expected, index) => {
      const { totalSeconds } = estimateJob(5, rtf, index + 1);
      assert.ok(Math.abs(totalSeconds - expected) < 1, `RTF ${rtf}, ${index + 1} máy: ${totalSeconds}`);
    });
  }
});

test("khớp bảng thời gian video 30 phút trong docs/design.md", () => {
  assert.equal(Math.round(estimateJob(30, 0.14, 1).totalSeconds), 288);
  assert.equal(Math.round(estimateJob(30, 0.14, 3).totalSeconds), 105);
  assert.equal(Math.round(estimateJob(30, 1.3, 1).totalSeconds / 60), 33);
  assert.equal(Math.round(estimateJob(30, 1.3, 3).totalSeconds / 60), 11);
});
