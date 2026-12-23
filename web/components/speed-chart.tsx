"use client";

import { useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/effects/count-up";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import { estimateJob, VOICES } from "@/lib/capacity";
import { cn } from "@/lib/cn";
import { splitDuration } from "@/lib/format";
import { gsap, MOTION_OK } from "@/lib/gsap";

const LENGTHS = [
  { value: "5", label: "5 phút" },
  { value: "30", label: "30 phút" },
] as const;

const SECONDS_PER_SQUARE = { "5": 5, "30": 30 } as const;
const VOICE_OPTIONS = VOICES.map((voice) => ({ value: voice.id, label: voice.label }));

type VoiceId = (typeof VOICES)[number]["id"];
type LengthValue = (typeof LENGTHS)[number]["value"];

/** Thời gian xử lý theo số máy; mỗi ô vuông là một khoảng thời gian bằng nhau. */
export function SpeedChart() {
  const ref = useRef<HTMLDivElement>(null);
  const [voiceId, setVoiceId] = useState<VoiceId>("kokoro");
  const [length, setLength] = useState<LengthValue>("5");
  const synthesisRtf = VOICES.find((voice) => voice.id === voiceId)?.synthesisRtf ?? 0;
  const secondsPerSquare = SECONDS_PER_SQUARE[length];

  useEffect(() => {
    const media = gsap.matchMedia(ref);
    media.add(MOTION_OK, () => {
      gsap.from("[data-square]", {
        opacity: 0,
        duration: 0.3,
        stagger: { amount: 0.7 },
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
    });
    return () => media.revert();
  }, [voiceId, length]);

  return (
    <Card ref={ref}>
      <CardHeader>
        <CardTitle>Thời gian lồng tiếng</CardTitle>
        <Segmented label="Độ dài video" options={LENGTHS} value={length} onValueChange={setLength} />
      </CardHeader>
      <CardContent className="grid gap-6">
        <Segmented label="Giọng đọc" options={VOICE_OPTIONS} value={voiceId} onValueChange={setVoiceId} />
        {[1, 2, 3].map((workers) => {
          const estimate = estimateJob(Number(length), synthesisRtf, workers);
          const total = splitDuration(estimate.totalSeconds);
          const serial = Math.round(estimate.serialSeconds / secondsPerSquare);
          const parallel = Math.max(1, Math.round(estimate.parallelSeconds / secondsPerSquare));
          return (
            <div key={workers} className="grid gap-2">
              <p className="flex items-baseline justify-between text-sm text-muted">
                {workers} máy
                <span className="text-base font-medium text-ink">
                  <CountUp value={total.value} decimals={total.decimals} /> {total.unit}
                </span>
              </p>
              <div aria-hidden="true" className="grid grid-cols-[repeat(25,minmax(0,1fr))] gap-[3px]">
                {Array.from({ length: serial + parallel }, (_, index) => (
                  <span
                    key={`${voiceId}-${length}-${index}`}
                    data-square
                    className={cn("aspect-square rounded-[2px]", index < serial ? "bg-source" : "bg-accent")}
                  />
                ))}
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-source" /> Chạy trên một máy
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-accent" /> Chia cho nhiều máy
          </span>
          <span>Mỗi ô là {secondsPerSquare} giây</span>
        </div>
      </CardContent>
    </Card>
  );
}
