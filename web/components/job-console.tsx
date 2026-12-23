"use client";

import { Check, Pause, Play, PowerOff, RotateCcw } from "lucide-react";
import { useReducer, useRef } from "react";
import { BorderBeam } from "@/components/effects/border-beam";
import { Badge, StatusDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ConnectorGauge } from "@/components/ui/data";
import { cn } from "@/lib/cn";
import { formatClock } from "@/lib/format";
import {
  createSimulation,
  isParallel,
  LEASE_SECONDS,
  PHASES,
  tick,
  toggleWorker,
  WORK_SECONDS,
  type Phase,
  type Segment,
  type SimulationState,
} from "@/lib/simulation";
import { useAutoplay, useInViewInterval } from "./use-in-view-interval";

const TICK_MS = 250;

type Action = { type: "tick" } | { type: "reset" } | { type: "toggle"; index: number };

function reduce(state: SimulationState, action: Action): SimulationState {
  switch (action.type) {
    case "tick":
      return tick(state);
    case "toggle":
      return toggleWorker(state, action.index);
    case "reset":
      return createSimulation();
  }
}

function PhaseSteps({ phase }: { phase: Phase }) {
  const current = PHASES.findIndex((item) => item.id === phase);
  return (
    <ol className="grid grid-cols-3 border-b sm:grid-cols-6">
      {PHASES.map((item, index) => {
        const isDone = index < current || phase === "DONE";
        const isCurrent = index === current && !isDone;
        return (
          <li
            key={item.id}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "flex items-center gap-2 border-t-2 border-transparent px-4 py-3 text-sm text-faint transition-colors",
              isDone && "text-muted",
              isCurrent && "border-accent text-ink",
            )}
          >
            {isDone ? <Check aria-hidden="true" className="size-3.5 text-accent-fg" /> : <StatusDot active={isCurrent} />}
            {item.label}
          </li>
        );
      })}
    </ol>
  );
}

function SegmentCell({ index, segment, workSeconds }: { index: number; segment: Segment; workSeconds: number }) {
  const progress = segment.status === "done" ? 1 : segment.elapsed / workSeconds;
  const label = { queued: "chờ", leased: "đang làm", done: "xong" }[segment.status];
  return (
    <li className="relative overflow-hidden border bg-canvas px-2.5 py-2">
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 origin-left transition-transform duration-300 ease-linear",
          segment.status === "done" ? "bg-accent" : "bg-accent/40",
        )}
        style={{ transform: `scaleX(${segment.status === "queued" ? 0 : progress})` }}
      />
      <span className="relative flex items-baseline justify-between gap-1 font-mono text-xs">
        <span>{index + 1}</span>
        <span className={segment.status === "done" ? "text-white" : "text-muted"}>
          {segment.attempt > 1 ? `lần ${segment.attempt}` : label}
        </span>
      </span>
    </li>
  );
}

/** Job giả lập trên ba máy xử lý; tắt máy để xem việc được giao lại. */
export function JobConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, dispatch] = useReducer(reduce, undefined, () => createSimulation());
  const [isRunning, setRunning] = useAutoplay();
  useInViewInterval(ref, () => dispatch({ type: "tick" }), TICK_MS, isRunning);

  const workSeconds = isParallel(state.phase) ? WORK_SECONDS[state.phase] : 1;
  const areAllOffline = state.workers.every((worker) => !worker.online);

  return (
    <Card ref={ref} className="relative">
      {isRunning && <BorderBeam />}
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle>bai-giang.mp4</CardTitle>
          <span className="font-mono text-sm text-faint">{formatClock(state.clock)}</span>
          <Badge>Giả lập, nhanh gấp 4</Badge>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={() => setRunning(!isRunning)}>
            {isRunning ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {isRunning ? "Tạm dừng" : "Chạy"}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => dispatch({ type: "reset" })}>
            <RotateCcw aria-hidden="true" /> Làm lại
          </Button>
        </div>
      </CardHeader>

      <PhaseSteps phase={state.phase} />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_22rem]">
        <div className="grid content-start gap-6 p-4 md:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {state.workers.map((worker, index) => {
              const leaseLeft = worker.segment === null ? 0 : (state.segments[worker.segment]?.leaseLeft ?? 0);
              return (
                <div key={worker.name} className="grid gap-3 border bg-canvas p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm">{worker.name}</span>
                    <StatusDot active={worker.online} />
                  </div>
                  <ConnectorGauge
                    label={
                      !worker.online ? "Mất kết nối" : worker.segment === null ? "Đang rảnh" : `Đoạn ${worker.segment + 1}`
                    }
                    display={worker.segment === null ? "–" : `hạn ${leaseLeft} giây`}
                    value={leaseLeft / LEASE_SECONDS}
                  />
                  <Button
                    size="sm"
                    variant={worker.online ? "secondary" : "primary"}
                    onClick={() => dispatch({ type: "toggle", index })}
                  >
                    {worker.online && <PowerOff aria-hidden="true" />}
                    {worker.online ? "Tắt máy này" : "Bật lại"}
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="grid gap-3">
            <p className="text-sm text-muted">
              {state.phase === "FAILED"
                ? "Một đoạn hỏng quá ba lần nên job dừng. Sẽ tự chạy lại."
                : isParallel(state.phase)
                  ? areAllOffline
                    ? "Không còn máy nào, các đoạn chờ trong hàng đợi."
                    : "Mỗi máy rảnh tự lấy đoạn kế tiếp."
                  : state.phase === "DONE"
                    ? "Đã có video tiếng Anh và hai tệp phụ đề."
                    : "Khâu này chạy trên máy điều phối."}
            </p>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {state.segments.map((segment, index) => (
                <SegmentCell key={index} index={index} segment={segment} workSeconds={workSeconds} />
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t lg:border-t-0 lg:border-l">
          <p className="border-b px-4 py-3 text-sm text-faint">Nhật ký máy điều phối</p>
          {/* Dòng mới nằm dưới cùng; phần cũ bị cắt ở mép trên */}
          <ol className="flex h-72 flex-col justify-end gap-1.5 overflow-hidden mask-t-from-70% p-4 font-mono text-xs leading-relaxed">
            {state.log.slice(-14).map((line) => (
              <li key={line.id} className="flex gap-3">
                <span className="shrink-0 text-faint">{formatClock(line.clock)}</span>
                <span className={{ info: "text-muted", ok: "text-accent-fg", warn: "text-danger" }[line.tone]}>
                  {line.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Card>
  );
}
