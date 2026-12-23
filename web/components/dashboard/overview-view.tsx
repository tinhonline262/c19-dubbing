"use client";

import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, EmptyState } from "@/components/ui/feedback";
import { getReadySeconds, isRunning, LIMITS } from "@/lib/workspace";
import { JobTable } from "./job-table";
import { PageHeader, UploadDialog } from "./shell";
import { useWorkspace } from "./workspace-provider";

export function OverviewView() {
  const { jobs, workers, dispatch } = useWorkspace();
  const active = jobs.filter((job) => isRunning(job) || job.state === "UPLOADED");
  const degraded = jobs.filter((job) => job.state === "DEGRADED");
  const readyMinutes = Math.round(jobs.reduce((sum, job) => sum + getReadySeconds(job), 0) / 60);

  const stats = [
    { label: "Đang xử lý", value: `${jobs.filter(isRunning).length} trên ${LIMITS.activeJobs}` },
    { label: "Chờ tới lượt", value: String(jobs.filter((job) => job.state === "UPLOADED").length) },
    { label: "Tiếng Anh nghe được", value: `${readyMinutes} phút` },
    {
      label: "Máy đang nối",
      value: `${workers.filter((worker) => worker.isOnline).length} trên ${workers.length}`,
    },
  ];

  return (
    <>
      <PageHeader title="Tổng quan" action={<UploadDialog />} />

      {degraded.map((job) => (
        <Alert
          key={job.id}
          tone="danger"
          title={`Chưa dịch được “${job.title}”`}
          action={
            <div className="flex gap-2">
              <Button size="sm" onClick={() => dispatch({ type: "retry", id: job.id })}>
                Dịch lại
              </Button>
              <ButtonLink size="sm" variant="ghost" href={`/app/video/?id=${job.id}`}>
                Xem video
              </ButtonLink>
            </div>
          }
        >
          Dịch vụ dịch không trả lời. Lời tiếng Việt đã chép xong và được giữ lại.
        </Alert>
      ))}

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-line lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="grid gap-1.5 bg-surface p-5">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="font-display text-2xl font-semibold tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <Card>
        <CardHeader>
          <CardTitle>Đang làm</CardTitle>
          <Link href="/app/videos/" className="text-sm text-accent-fg underline-offset-4 hover:underline">
            Tất cả video
          </Link>
        </CardHeader>
        {active.length > 0 ? (
          <JobTable jobs={active} label="Video đang làm" />
        ) : (
          <EmptyState
            title="Không có video nào đang chạy"
            description="Tải một bài giảng lên, hoặc mở video đã xong để xem lại."
            action={<UploadDialog />}
          />
        )}
      </Card>
    </>
  );
}
