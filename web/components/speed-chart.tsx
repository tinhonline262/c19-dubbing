"use client";

import { useState } from "react";
import { CountUp } from "@/components/effects/count-up";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import { estimateJob, VOICES } from "@/lib/capacity";
import { splitDuration } from "@/lib/format";

const LENGTHS = [
  { value: "5", label: "5 phút" },
  { value: "30", label: "30 phút" },
] as const;

const WORKER_COUNTS = [1, 2, 3] as const;
const VOICE_OPTIONS = VOICES.map((voice) => ({ value: voice.id, label: voice.label }));

type VoiceId = (typeof VOICES)[number]["id"];
type LengthValue = (typeof LENGTHS)[number]["value"];

/** Thời gian xử lý theo số máy; ba thanh dùng chung một thang, thanh một máy là dài nhất. */
export function SpeedChart() {
  const [voiceId, setVoiceId] = useState<VoiceId>("kokoro");
  const [length, setLength] = useState<LengthValue>("5");
  const synthesisRtf = VOICES.find((voice) => voice.id === voiceId)?.synthesisRtf ?? 0;
  const longestSeconds = estimateJob(Number(length), synthesisRtf, 1).totalSeconds;
  const toWidth = (seconds: number) => ({ width: `${(seconds / longestSeconds) * 100}%` });

  return (
    <Card data-slot="speed-chart">
      <CardHeader>
        <CardTitle>Thời gian lồng tiếng</CardTitle>
        <Segmented label="Độ dài video" options={LENGTHS} value={length} onValueChange={setLength} />
      </CardHeader>
      <CardContent className="grid gap-6">
        <Segmented label="Giọng đọc" options={VOICE_OPTIONS} value={voiceId} onValueChange={setVoiceId} />
        {WORKER_COUNTS.map((workers) => {
          const estimate = estimateJob(Number(length), synthesisRtf, workers);
          const total = splitDuration(estimate.totalSeconds);
          return (
            <div key={workers} className="grid gap-2">
              <p className="flex items-baseline justify-between">
                <span className="eyebrow text-muted">{workers} máy</span>
                <span className="font-mono text-lead tabular-nums">
                  <CountUp value={total.value} decimals={total.decimals} /> {total.unit}
                </span>
              </p>
              <div aria-hidden="true" className="flex h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="bg-source transition-[width] duration-500 ease-out" style={toWidth(estimate.serialSeconds)} />
                <span className="bg-accent transition-[width] duration-500 ease-out" style={toWidth(estimate.parallelSeconds)} />
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-4 rounded-full bg-source" /> Chạy trên một máy
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-4 rounded-full bg-accent" /> Chia cho nhiều máy
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
