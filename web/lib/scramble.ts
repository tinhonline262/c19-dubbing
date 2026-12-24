const CHARSET = "ABCDEFGHKLMNOPRSTUVXYabcdeghiklmnopqrstuvxy0123456789";

/** Phần đã đúng và phần còn nhiễu của một từ; từ chưa hiện thì cả hai đều rỗng. */
export interface ScrambledWord {
  resolved: string;
  noise: string;
}

/** Tách thành từng từ và đánh dấu từ nào thuộc cụm cần nhấn. */
export function splitWords(text: string, highlight?: string): { word: string; isHighlighted: boolean }[] {
  const from = highlight ? text.indexOf(highlight) : -1;
  const to = from + (highlight?.length ?? 0);
  let position = 0;
  return text.split(" ").map((word) => {
    const start = position;
    position += word.length + 1;
    return { word, isHighlighted: from >= 0 && start >= from && start < to };
  });
}

/** `resolved` ký tự đầu là chữ thật, tiếp theo là chữ nhiễu cho tới `visible`, sau đó là trống. */
export function scrambleWords(text: string, resolved: number, visible: number): ScrambledWord[] {
  let start = 0;
  return text.split(" ").map((word) => {
    const shown = Math.min(word.length, Math.max(0, Math.ceil(visible) - start));
    const settled = Math.min(shown, Math.max(0, Math.ceil(resolved) - start));
    start += word.length + 1;
    const noise = Array.from({ length: shown - settled }, () => CHARSET[Math.floor(Math.random() * CHARSET.length)]);
    return { resolved: word.slice(0, settled), noise: noise.join("") };
  });
}

/** Như scrambleWords nhưng coi các dòng là một câu liền: dòng trên xong mới tới dòng dưới. */
export function scrambleLines(lines: readonly string[], resolved: number, visible: number): ScrambledWord[][] {
  let start = 0;
  return lines.map((line) => {
    const offset = start;
    start += line.length;
    return scrambleWords(line, resolved - offset, visible - offset);
  });
}
