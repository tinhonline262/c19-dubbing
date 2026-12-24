import assert from "node:assert/strict";
import { test } from "node:test";
import { HOLD_MS, titleFrame } from "./title-loop.ts";

const FIRST = ["Bài giảng,", "tiếng Anh"];
const SECOND = ["Lectures,", "in English"];

/** Chữ đang thấy của một câu: null là cả câu đứng yên. */
function shown(elapsedMs: number, index: 0 | 1): string | null {
  const frame = titleFrame(elapsedMs, FIRST, SECOND).sentences[index];
  return frame && frame.flat().map((word) => word.resolved + word.noise).join("");
}

test("hai câu thay phiên nhau đứng yên, không bao giờ cùng hiện", () => {
  const standing: number[] = [];
  for (let at = 0; at < 40_000; at += 40) {
    const texts = [shown(at, 0), shown(at, 1)];
    assert.ok(texts.includes(""), `lúc ${at} ms cả hai câu cùng hiện`);
    const index = texts.indexOf(null);
    if (index >= 0 && standing.at(-1) !== index) {
      standing.push(index);
    }
  }
  assert.deepEqual(standing.slice(0, 5), [0, 1, 0, 1, 0]);
});

test("đứng yên đủ thời gian và báo đúng phần còn phải chờ", () => {
  let startedAt = 0;
  while (shown(startedAt, 0) !== null) {
    startedAt += 10;
  }
  assert.equal(titleFrame(startedAt, FIRST, SECOND).restMs, HOLD_MS);
  assert.equal(titleFrame(startedAt + 1000, FIRST, SECOND).restMs, HOLD_MS - 1000);
  assert.equal(shown(startedAt + HOLD_MS - 1, 0), null);
  assert.notEqual(shown(startedAt + HOLD_MS + 100, 0), null);
});

test("thu về từ cuối câu, nhả ra từ đầu câu", () => {
  let holdEndsAt = 0;
  while (shown(holdEndsAt, 0) !== null) {
    holdEndsAt += 10;
  }
  holdEndsAt += HOLD_MS;
  const lengths = [100, 300, 500].map((ms) => shown(holdEndsAt + ms, 0)?.length ?? 0);
  assert.deepEqual(lengths, lengths.toSorted((a, b) => b - a));
  assert.match(shown(holdEndsAt + 300, 0) ?? "", /^Bài/);
  assert.match(shown(holdEndsAt + 1300, 1) ?? "", /^Lec/);
});
