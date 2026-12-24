import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateJob } from "./capacity.ts";

test("khớp bảng thời gian video 5 phút trong docs/design.md", () => {
  const table: [rtf: number, seconds: number[]][] = [
    [0.14, [58, 35, 30]],
    [1.3, [336, 174, 142]],
  ];
  for (const [rtf, seconds] of table) {
    seconds.forEach((expected, index) => {
      const { totalSeconds } = estimateJob(5, rtf, index + 1);
      assert.ok(Math.abs(totalSeconds - expected) < 1, `RTF ${rtf}, ${index + 1} máy: ${totalSeconds}`);
    });
  }
});

test("khớp bảng thời gian video 30 phút trong docs/design.md", () => {
  assert.equal(Math.round(estimateJob(30, 0.14, 1).totalSeconds), 295);
  assert.equal(Math.round(estimateJob(30, 0.14, 3).totalSeconds), 113);
  assert.equal(Math.round(estimateJob(30, 1.3, 1).totalSeconds / 60), 33);
  assert.equal(Math.round(estimateJob(30, 1.3, 3).totalSeconds / 60), 11);
});
