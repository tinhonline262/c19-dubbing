"use client";

import { Pause, Play } from "lucide-react";
import { useReducer, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import { cn } from "@/lib/cn";
import { formatClock } from "@/lib/format";
import { LECTURE, LECTURE_MS, LECTURE_TITLE } from "@/lib/lecture";
import {
  createPlayer,
  getReadyMs,
  isDubbed,
  isWaiting,
  MAX_WAIT_MS,
  reducePlayer,
  TICK_MS,
  type PlayerState,
} from "@/lib/player";
import { DubTimeline } from "./dub-timeline";
import { useInViewInterval } from "./use-in-view-interval";

const DUB_STATES = [
  { value: "READY", label: "Đã xong" },
  { value: "PROCESSING", label: "Đang xử lý" },
  { value: "NONE", label: "Chưa lồng tiếng" },
  { value: "OFFLINE", label: "Mất máy chủ" },
] as const;

function describe(state: PlayerState): string {
  if (state.dubState === "OFFLINE") {
    return "Đang nối lại máy chủ. Video vẫn phát bằng tiếng gốc.";
  }
  if (state.dubState === "NONE") {
    return "Bài này chưa có tiếng Anh. Bạn đang nghe tiếng gốc.";
  }
  if (isWaiting(state)) {
    return `Chờ đoạn kế tiếp, tối đa ${MAX_WAIT_MS / 1000} giây.`;
  }
  if (isDubbed(state)) {
    return "Đang nghe tiếng Anh, tiếng gốc còn 10%.";
  }
  return state.isDubEnabled ? "Đoạn này chưa xong nên tạm phát tiếng gốc." : "Đang nghe tiếng gốc.";
}

/** Trình xem giả lập: chỉ có hình và phụ đề, không có tiếng. */
export function DemoPlayer() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, dispatch] = useReducer(reducePlayer, LECTURE_MS, createPlayer);
  const needsTicking = state.isPlaying || state.dubState === "PROCESSING";
  useInViewInterval(ref, () => dispatch({ type: "tick" }), TICK_MS, needsTicking);

  const { positionMs } = state;
  const readyMs = getReadyMs(state);
  const hasDub = isDubbed(state);
  const current = LECTURE.findLast((utterance) => utterance.startMs <= positionMs) ?? LECTURE[0];
  const isSpeaking =
    current !== undefined &&
    positionMs >= current.startMs &&
    positionMs < Math.max(current.endMs, hasDub ? current.dubEndMs : 0);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-heading">{LECTURE_TITLE}</h2>
        <div className="max-w-full overflow-x-auto">
          <Segmented
            label="Trạng thái bài giảng"
            options={DUB_STATES}
            value={state.dubState}
            onValueChange={(dubState) => dispatch({ type: "setDubState", dubState })}
          />
        </div>
      </div>

      <Card>
        <div className="relative grid min-h-96 content-center justify-items-center gap-5 bg-[radial-gradient(40rem_20rem_at_50%_40%,var(--color-accent-soft),transparent)] px-5 py-16 text-center md:min-h-[28rem]">
          <Badge className="absolute top-4 left-4">Bản giả lập, không có tiếng</Badge>
          <p
            lang={hasDub ? "en" : "vi"}
            className={cn(
              "max-w-[28ch] text-balance transition-opacity",
              hasDub ? "serif-accent text-[1.75rem]" : "font-display text-title",
              !isSpeaking && "opacity-75",
            )}
          >
            {hasDub ? current?.target : current?.source}
          </p>
          <p
            lang={hasDub ? "vi" : "en"}
            className={cn("max-w-[52ch] text-muted transition-opacity", !isSpeaking && "opacity-75")}
          >
            {hasDub ? current?.source : state.dubState === "NONE" || state.dubState === "OFFLINE" ? "" : current?.target}
          </p>
        </div>

        <div className="grid gap-4 border-t p-4 md:p-6">
          <DubTimeline positionMs={positionMs} readyMs={readyMs} />
          <input
            type="range"
            aria-label="Vị trí phát"
            aria-valuetext={`${formatClock(positionMs / 1000)} trên ${formatClock(LECTURE_MS / 1000)}`}
            min={0}
            max={LECTURE_MS}
            step={500}
            value={positionMs}
            onChange={(event) => dispatch({ type: "seek", positionMs: Number(event.target.value) })}
            className="w-full accent-accent"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button size="icon" aria-label={state.isPlaying ? "Tạm dừng" : "Phát"} onClick={() => dispatch({ type: "togglePlay" })}>
              {state.isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </Button>
            <span className="font-mono text-sm text-muted">
              {formatClock(positionMs / 1000)} / {formatClock(LECTURE_MS / 1000)}
            </span>
            {state.dubState === "NONE" ? (
              <Button variant="secondary" onClick={() => dispatch({ type: "setDubState", dubState: "PROCESSING" })}>
                Gửi xử lý
              </Button>
            ) : (
              <Button
                variant="secondary"
                disabled={state.dubState === "OFFLINE"}
                aria-pressed={state.isDubEnabled}
                onClick={() => dispatch({ type: "toggleDub" })}
              >
                {state.isDubEnabled ? "Nghe tiếng gốc" : "Nghe tiếng Anh"}
              </Button>
            )}
            {state.dubState === "PROCESSING" && <Badge tone="accent">Đã xong đến {formatClock(readyMs / 1000)}</Badge>}
            <p role="status" className="text-sm text-muted sm:ml-auto">
              {describe(state)}
            </p>
          </div>
        </div>
      </Card>

      {current && (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-line sm:grid-cols-4">
          {[
            ["Câu", `${LECTURE.indexOf(current) + 1} trên ${LECTURE.length}`],
            ["Chỗ trống", `${(current.slotMs / 1000).toLocaleString("vi-VN")} giây`],
            ["Tốc độ đọc", `${current.speed.toLocaleString("vi-VN", { maximumFractionDigits: 2 })} lần`],
            ["Độ lệch", `${Math.round(current.driftMs)} ms`],
          ].map(([term, value]) => (
            <div key={term} className="grid gap-1 bg-canvas p-4">
              <dt className="text-sm text-faint">{term}</dt>
              <dd className="font-mono">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
