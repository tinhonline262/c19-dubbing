"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { GlassPanel } from "@/components/effects/glass-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PriorityMeter } from "@/components/ui/data";
import { LECTURE } from "@/lib/lecture";
import { MAX_SPEED } from "@/lib/timing";
import { useAutoplay, useInViewInterval } from "./use-in-view-interval";

const SENTENCE_MS = 4500;

/** Từng câu của bài mẫu: lời gốc, lời Anh, và câu tiếng Anh vừa chỗ trống tới đâu. */
export function HeroSample() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [isRunning, setRunning] = useAutoplay();
  useInViewInterval(ref, () => setIndex((current) => (current + 1) % LECTURE.length), SENTENCE_MS, isRunning);

  const sentence = LECTURE[index];
  if (!sentence) {
    return null;
  }
  const dubMs = sentence.dubEndMs - sentence.dubStartMs;
  const seconds = (ms: number) => (ms / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 1 });

  return (
    <GlassPanel>
      <div ref={ref} className="grid gap-5 p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow text-accent-fg tabular-nums">
            Câu {index + 1}/{LECTURE.length}
          </p>
          <div className="flex items-center gap-1">
            <Badge>Bài mẫu</Badge>
            <Button
              variant="ghost"
              size="icon"
              aria-label={isRunning ? "Dừng chuyển câu" : "Tự chuyển câu"}
              onClick={() => setRunning(!isRunning)}
              className="-my-2 -mr-2"
            >
              {isRunning ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </Button>
          </div>
        </div>
        {/* Đủ chỗ cho câu dài nhất, để tấm kính không nhấp nhổm khi đổi câu */}
        <div className="grid min-h-40 content-start gap-3">
          <p className="text-white/75">{sentence.source}</p>
          <p lang="en" className="serif-accent text-balance">
            {sentence.target}
          </p>
        </div>
        <PriorityMeter
          label="Chỗ trống đã dùng"
          display={`${seconds(dubMs)} / ${seconds(sentence.slotMs)} giây`}
          value={dubMs / sentence.slotMs}
        />
        <PriorityMeter
          label="Tốc độ đọc"
          display={`${sentence.speed.toLocaleString("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×`}
          value={(sentence.speed - 1) / (MAX_SPEED - 1)}
        />
      </div>
    </GlassPanel>
  );
}
