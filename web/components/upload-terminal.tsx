"use client";

import { RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { useAutoplay, useInViewInterval } from "./use-in-view-interval";

type Tone = "command" | "info" | "ok" | "warn";

// Thứ tự thông điệp theo LDTP/1 trong docs/design.md. Còn tối đa 2 MiB chưa xác nhận khi đứt mạng.
const LINES: readonly { tone: Tone; text: string }[] = [
  { tone: "command", text: "tải lên bai-giang.mp4 (94 MiB)" },
  { tone: "info", text: "→ HELLO        ← HELLO_OK      cửa sổ 2 MiB" },
  { tone: "info", text: "→ UPLOAD_INIT  ← UPLOAD_READY  từ byte 0" },
  { tone: "info", text: "→ DATA         ← ACK           24 MiB" },
  { tone: "info", text: "→ DATA         ← ACK           47 MiB" },
  { tone: "warn", text: "mất kết nối ở 49 MiB" },
  { tone: "info", text: "thử lại sau 1 giây" },
  { tone: "info", text: "→ HELLO        ← HELLO_OK" },
  { tone: "info", text: "→ UPLOAD_INIT  ← UPLOAD_READY  từ 47 MiB" },
  { tone: "ok", text: "chỉ gửi lại 2 MiB" },
  { tone: "info", text: "→ DATA         ← ACK           94 MiB" },
  { tone: "ok", text: "← UPLOAD_OK    SHA-256 hai đầu khớp" },
];

const TONE_CLASS: Record<Tone, string> = {
  command: "text-ink",
  info: "text-muted",
  ok: "text-accent-ink",
  warn: "text-danger",
};

export function UploadTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(1);
  const [isMotionAllowed] = useAutoplay();
  const isFinished = visible >= LINES.length;
  useInViewInterval(ref, () => setVisible((count) => count + 1), 650, isMotionAllowed && !isFinished);

  return (
    <Card ref={ref}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle>Đứt mạng giữa chừng</CardTitle>
          <Badge>Giả lập</Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setVisible(1)}>
          <RotateCcw aria-hidden="true" /> Chạy lại
        </Button>
      </CardHeader>
      <ol className="overflow-x-auto p-4 font-mono text-xs leading-7 whitespace-pre sm:text-sm sm:leading-7">
        {LINES.map((line, index) => (
          <li
            key={line.text}
            className={cn(
              "transition-opacity duration-300",
              TONE_CLASS[line.tone],
              // Giữ chỗ để khung không cao dần; bật giảm chuyển động thì hiện hết ngay.
              isMotionAllowed && index >= visible && "opacity-0",
            )}
          >
            {line.tone === "command" ? `$ ${line.text}` : line.text}
          </li>
        ))}
      </ol>
    </Card>
  );
}
