"use client";

import { useState } from "react";
import { Scrubber } from "@/components/ui/scrubber";
import { estimateJob, VOICES } from "@/lib/capacity";
import { cn } from "@/lib/cn";
import { splitDuration } from "@/lib/format";

const MINUTES_PER_DOT = 5;
const MAX_MINUTES = 600;
const WORKERS = 3;
const [VOICE] = VOICES;

/** Kéo để chọn số phút video mỗi tháng; mỗi chấm là một video 5 phút. */
export function UsageDots() {
  const [minutes, setMinutes] = useState(120);
  const videos = minutes / MINUTES_PER_DOT;
  const machine = splitDuration(estimateJob(MINUTES_PER_DOT, VOICE.synthesisRtf, WORKERS).totalSeconds * videos);

  return (
    <div data-slot="usage-dots" className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_20rem] lg:items-center">
      <div className="grid gap-6">
        <div aria-hidden="true" className="grid grid-cols-20 md:grid-cols-30">
          {Array.from({ length: MAX_MINUTES / MINUTES_PER_DOT }, (_, index) => (
            <span key={index} className="grid aspect-square place-items-center">
              <span
                className={cn(
                  "size-[42%] rounded-full transition-[background-color,scale] duration-300 ease-dot",
                  index < videos ? "bg-accent-hover" : "scale-60 bg-white/15",
                )}
              />
            </span>
          ))}
        </div>
        <Scrubber
          label="Số phút video mỗi tháng"
          value={minutes}
          min={30}
          max={MAX_MINUTES}
          step={30}
          onValueChange={setMinutes}
          valueText={`${minutes} phút, tức ${videos} video 5 phút`}
        />
      </div>
      <dl className="grid gap-5">
        <div className="flex flex-col-reverse gap-1">
          <dt className="eyebrow text-muted">Phút video mỗi tháng</dt>
          <dd className="font-display text-figure tabular-nums">{minutes}</dd>
        </div>
        <div className="flex flex-col-reverse gap-1">
          <dt className="eyebrow text-muted">Video 5 phút</dt>
          <dd className="font-mono text-lead tabular-nums">{videos}</dd>
        </div>
        <div className="flex flex-col-reverse gap-1">
          <dt className="eyebrow text-muted">Máy chạy, ước tính</dt>
          <dd className="font-mono text-lead tabular-nums">
            {machine.value.toLocaleString("vi-VN", { maximumFractionDigits: machine.decimals })} {machine.unit}
          </dd>
        </div>
      </dl>
    </div>
  );
}
