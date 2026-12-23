"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { Input } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
import { isRunning, LIMITS, type Job } from "@/lib/workspace";
import { JobTable } from "./job-table";
import { PageHeader, UploadDialog } from "./shell";
import { useWorkspace } from "./workspace-provider";

const FILTERS = [
  { value: "all", label: "Tất cả" },
  { value: "active", label: "Đang làm" },
  { value: "done", label: "Xong" },
  { value: "problem", label: "Cần xử lý" },
] as const;

type Filter = (typeof FILTERS)[number]["value"];

const MATCHES: Record<Filter, (job: Job) => boolean> = {
  all: () => true,
  active: (job) => isRunning(job) || job.state === "UPLOADED",
  done: (job) => job.state === "DONE",
  problem: (job) => job.state === "DEGRADED" || job.state === "FAILED",
};

/** Bỏ dấu để gõ "dinh tuyen" vẫn tìm ra "định tuyến". */
function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
}

export function VideosView() {
  const { jobs } = useWorkspace();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const visible = jobs.filter((job) => MATCHES[filter](job) && normalize(job.title).includes(normalize(query.trim())));

  return (
    <>
      <PageHeader
        title="Video"
        description={`Video và kết quả tự xóa sau ${LIMITS.retentionDays} ngày.`}
        action={<UploadDialog />}
      />
      <div className="grid grid-cols-1 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="max-w-full overflow-x-auto">
            <Segmented label="Lọc theo trạng thái" options={FILTERS} value={filter} onValueChange={setFilter} />
          </div>
          <Input
            type="search"
            aria-label="Tìm theo tên video"
            placeholder="Tìm theo tên"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="sm:w-64"
          />
        </div>
        <Card>
          {visible.length > 0 ? (
            <JobTable jobs={visible} label="Danh sách video" />
          ) : (
            <EmptyState
              title="Không có video nào khớp"
              description="Thử tên khác hoặc bỏ bộ lọc trạng thái."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setFilter("all");
                    setQuery("");
                  }}
                >
                  Xóa bộ lọc
                </Button>
              }
            />
          )}
        </Card>
      </div>
    </>
  );
}
