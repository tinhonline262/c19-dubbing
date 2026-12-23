"use client";

import { ArrowLeft, Check, Download } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { StatusDot } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Alert, EmptyState, Progress } from "@/components/ui/feedback";
import { Table, Td, Th } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/lib/cn";
import { formatClock } from "@/lib/format";
import { LECTURE } from "@/lib/lecture";
import { toSrt, type SubtitleLanguage } from "@/lib/subtitles";
import {
  countSegments,
  getProgress,
  getReadySeconds,
  TRANSCRIPT_JOB_ID,
  type Job,
  type JobState,
} from "@/lib/workspace";
import { JobStateBadge } from "./job-table";
import { PageHeader } from "./shell";
import { useWorkspace } from "./workspace-provider";

const STAGES: readonly { label: string; states: readonly JobState[] }[] = [
  { label: "Tách đoạn", states: ["SPLITTING"] },
  { label: "Chép lời", states: ["TRANSCRIBING"] },
  { label: "Dịch", states: ["TRANSLATING", "DEGRADED"] },
  { label: "Đọc tiếng Anh", states: ["SYNTHESIZING", "PLAYABLE"] },
  { label: "Ghép video", states: ["MUXING"] },
];

function downloadSubtitles(language: SubtitleLanguage): void {
  const url = URL.createObjectURL(new Blob([toSrt(LECTURE, language)], { type: "application/x-subrip" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `bai-giang.${language}.srt`;
  link.click();
  URL.revokeObjectURL(url);
}

function Stages({ job }: { job: Job }) {
  const current = STAGES.findIndex((stage) => stage.states.includes(job.state));
  return (
    <ol className="grid border-b sm:grid-cols-5">
      {STAGES.map((stage, index) => {
        const isDone = job.state === "DONE" || index < current;
        const isCurrent = index === current;
        const hasProblem = isCurrent && job.state === "DEGRADED";
        return (
          <li
            key={stage.label}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "flex items-center gap-2 border-l-2 border-transparent px-4 py-3 text-sm text-faint sm:border-t-2 sm:border-l-0",
              isDone && "text-muted",
              isCurrent && "border-accent text-ink",
              hasProblem && "border-danger text-danger",
            )}
          >
            {isDone ? (
              <Check aria-hidden="true" className="size-3.5 text-accent-ink" />
            ) : (
              <StatusDot active={isCurrent && !hasProblem} />
            )}
            {stage.label}
          </li>
        );
      })}
    </ol>
  );
}

function Segments({ job }: { job: Job }) {
  const total = countSegments(job);
  return (
    <div className="grid gap-4">
      <ul aria-label="Các đoạn" className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1.5">
        {Array.from({ length: total }, (_, index) => {
          const status =
            index < job.synthesizedSegments ? "có tiếng Anh" : index < job.transcribedSegments ? "đã chép lời" : "chờ";
          return (
            <li
              key={index}
              title={`Đoạn ${index + 1}: ${status}`}
              className={cn(
                "border py-2 text-center font-mono text-xs transition-colors",
                status === "có tiếng Anh" && "border-accent bg-accent text-white",
                status === "đã chép lời" && "border-source bg-source text-white",
                status === "chờ" && "text-faint",
              )}
            >
              {index + 1}
              <span className="sr-only">, {status}</span>
            </li>
          );
        })}
      </ul>
      <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        <span>
          Chép lời {job.transcribedSegments} trên {total}
        </span>
        <span>
          Đọc tiếng Anh {job.synthesizedSegments} trên {total}
        </span>
        <span>Nghe được đến {formatClock(getReadySeconds(job))}</span>
      </p>
    </div>
  );
}

function Transcript({ job }: { job: Job }) {
  if (job.id !== TRANSCRIPT_JOB_ID) {
    return (
      <EmptyState
        title="Video mẫu này không kèm lời"
        description="Chỉ bài “Vì sao TCP là giao thức tin cậy” có đủ lời Việt, lời Anh và độ lệch."
        action={
          <ButtonLink variant="secondary" href={`/app/video/?id=${TRANSCRIPT_JOB_ID}`}>
            Mở bài đó
          </ButtonLink>
        }
      />
    );
  }
  return (
    <Table aria-label="Lời của từng câu">
      <thead>
        <tr>
          <Th>Lúc</Th>
          <Th>Tiếng Việt</Th>
          <Th>Tiếng Anh</Th>
          <Th>Tốc độ</Th>
          <Th>Lệch</Th>
        </tr>
      </thead>
      <tbody>
        {LECTURE.map((utterance) => (
          <tr key={utterance.id} className="last:[&_td]:border-b-0">
            <Td className="font-mono text-faint">{formatClock(utterance.startMs / 1000)}</Td>
            <Td className="min-w-56 text-muted">{utterance.source}</Td>
            <Td lang="en" className="min-w-56">
              {utterance.target}
            </Td>
            <Td className="font-mono whitespace-nowrap">
              {utterance.speed.toLocaleString("vi-VN", { maximumFractionDigits: 2 })}×
            </Td>
            <Td className="font-mono whitespace-nowrap">{Math.round(utterance.driftMs)} ms</Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

function Downloads({ job }: { job: Job }) {
  const hasFiles = job.id === TRANSCRIPT_JOB_ID;
  return (
    <div className="grid max-w-xl gap-4">
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" disabled={!hasFiles} onClick={() => downloadSubtitles("en")}>
          <Download aria-hidden="true" /> Phụ đề Anh
        </Button>
        <Button variant="secondary" disabled={!hasFiles} onClick={() => downloadSubtitles("vi")}>
          <Download aria-hidden="true" /> Phụ đề Việt
        </Button>
        <Button variant="secondary" disabled>
          <Download aria-hidden="true" /> Video tiếng Anh
        </Button>
      </div>
      <p className="text-sm text-faint">
        {hasFiles
          ? "Hai tệp phụ đề là tệp SRT thật. Dữ liệu mẫu không có tệp video."
          : "Dữ liệu mẫu chỉ có phụ đề của bài “Vì sao TCP là giao thức tin cậy”."}
      </p>
    </div>
  );
}

export function VideoDetail() {
  const router = useRouter();
  const id = useSearchParams().get("id");
  const { jobs, dispatch } = useWorkspace();
  const job = jobs.find((item) => item.id === id);

  if (!job) {
    return (
      <Card>
        <EmptyState
          title="Không tìm thấy video"
          description="Video đã bị xóa, hết hạn lưu, hoặc đường dẫn sai."
          action={<ButtonLink href="/app/videos/">Về danh sách video</ButtonLink>}
        />
      </Card>
    );
  }

  return (
    <>
      <div className="grid gap-4">
        <Link href="/app/videos/" className="flex w-fit items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft aria-hidden="true" className="size-4" /> Video
        </Link>
        <PageHeader
          title={job.title}
          description={
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <JobStateBadge job={job} />
              <span className="font-mono">{job.id}</span>
              <span>{formatClock(job.durationSeconds)}</span>
              <span>{job.sizeMb} MB</span>
              <span>Giọng {job.voice}</span>
            </span>
          }
          action={
            <div className="flex flex-wrap gap-3">
              {job.id === TRANSCRIPT_JOB_ID && <ButtonLink href="/demo/">Mở trình xem</ButtonLink>}
              <Dialog
                title={`Xóa “${job.title}”?`}
                description="Video gốc, bản tiếng Anh và phụ đề đều bị xóa. Không khôi phục được."
                trigger={<Button variant="danger">Xóa video</Button>}
              >
                <Button
                  variant="danger"
                  className="justify-self-end"
                  onClick={() => {
                    dispatch({ type: "remove", id: job.id });
                    router.push("/app/videos/");
                  }}
                >
                  Xóa vĩnh viễn
                </Button>
              </Dialog>
            </div>
          }
        />
      </div>

      {job.state === "DEGRADED" && (
        <Alert
          tone="danger"
          title="Dịch vụ dịch không trả lời"
          action={
            <Button size="sm" onClick={() => dispatch({ type: "retry", id: job.id })}>
              Dịch lại
            </Button>
          }
        >
          Đã thử lại hai lần. Lời tiếng Việt được giữ lại, dịch lại không phải chép lời lần nữa.
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Tiến độ</CardTitle>
          <span className="font-mono text-sm text-muted">{Math.round(getProgress(job) * 100)}%</span>
        </CardHeader>
        <Stages job={job} />
        <CardContent className="grid gap-6 md:p-6">
          <Progress label={`Tiến độ ${job.title}`} value={getProgress(job)} />
          <Segments job={job} />
        </CardContent>
      </Card>

      <Tabs
        label="Nội dung video"
        tabs={[
          { value: "transcript", label: "Lời và độ lệch", content: <Card><Transcript job={job} /></Card> },
          { value: "downloads", label: "Tải về", content: <Downloads job={job} /> },
        ]}
      />
    </>
  );
}
