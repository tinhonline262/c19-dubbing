import assert from "node:assert/strict";
import { test } from "node:test";
import { scrambleLines, scrambleWords, splitWords } from "./scramble.ts";

test("chữ thật, chữ nhiễu và chỗ trống nối nhau đúng ranh giới từ", () => {
  const words = scrambleWords("nghe bằng tiếng", 6, 8);
  assert.deepEqual(words.map((word) => word.resolved), ["nghe", "b", ""]);
  assert.deepEqual(words.map((word) => word.noise.length), [0, 2, 0]);
});

test("hai đầu mút: chưa hiện gì và hiện đủ", () => {
  assert.deepEqual(scrambleWords("một hai", -3, 0), [
    { resolved: "", noise: "" },
    { resolved: "", noise: "" },
  ]);
  assert.deepEqual(scrambleWords("một hai", 99, 99).map((word) => word.resolved), ["một", "hai"]);
});

test("dòng dưới chỉ bắt đầu khi dòng trên đã hiện hết", () => {
  const [first, second] = scrambleLines(["abc", "def"], 2, 4);
  assert.equal(first?.[0]?.resolved, "ab");
  assert.equal(first?.[0]?.noise.length, 1);
  assert.equal(second?.[0]?.noise.length, 1);
});

test("chỉ nhấn các từ nằm trong cụm", () => {
  assert.deepEqual(
    splitWords("nghe bằng tiếng Anh", "tiếng Anh").map((item) => item.isHighlighted),
    [false, false, true, true],
  );
});
