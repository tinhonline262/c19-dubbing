"use client";

import Link from "next/link";
import { Badge, StatusDot } from "@/components/ui/badge";
import { Progress } from "@/components/ui/feedback";
import { Table, Td, Th } from "@/components/ui/table";
import { formatClock } from "@/lib/format";
import { getProgress, getStateLabel, isRunning, type Job } from "@/lib/workspace";

const DATE_FORMAT = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Ho_Chi_Minh",
});

export function JobStateBadge({ job }: { job: Job }) {
  const hasProblem = job.state === "DEGRADED" || job.state === "FAILED";
  return (
    <Badge tone={hasProblem ? "danger" : isRunning(job) ? "accent" : "neutral"}>
      {!hasProblem && job.state !== "DONE" && <StatusDot active={isRunning(job)} />}
      {getStateLabel(job.state)}
    </Badge>
  );
}

export function JobTable({ jobs, label }: { jobs: readonly Job[]; label: string }) {
  return (
    <Table aria-label={label}>
      <thead>
        <tr>
          <Th>Video</Th>
          <Th>Trạng thái</Th>
          <Th className="w-48">Tiến độ</Th>
          <Th>Dài</Th>
          <Th>Giọng</Th>
          <Th>Tải lên</Th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job.id} className="transition-colors hover:bg-white/3 last:[&_td]:border-b-0">
            <Td className="min-w-64">
              <Link
                href={`/app/video/?id=${job.id}`}
                className="font-medium underline-offset-4 hover:text-accent-ink hover:underline"
              >
                {job.title}
              </Link>
            </Td>
            <Td>
              <JobStateBadge job={job} />
            </Td>
            <Td>
              <div className="flex min-w-40 items-center gap-3 py-0.5">
                <Progress label={`Tiến độ ${job.title}`} value={getProgress(job)} className="flex-1" />
                <span className="w-10 text-right font-mono text-xs text-muted">{Math.round(getProgress(job) * 100)}%</span>
              </div>
            </Td>
            <Td className="font-mono text-muted">{formatClock(job.durationSeconds)}</Td>
            <Td className="text-muted">{job.voice}</Td>
            <Td className="whitespace-nowrap text-muted">{DATE_FORMAT.format(new Date(job.createdAt))}</Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
