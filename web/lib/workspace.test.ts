import assert from "node:assert/strict";
import { test } from "node:test";
import { countSegments, getProgress, isRunning, LIMITS, retryJob, sampleJobs, tickJobs, type Job } from "./workspace.ts";

function tickTimes(jobs: readonly Job[], times: number, onTick?: (jobs: readonly Job[]) => void): readonly Job[] {
  let current = jobs;
  for (let i = 0; i < times; i++) {
    current = tickJobs(current);
    onTick?.(current);
  }
  return current;
}

test("không bao giờ chạy quá số job cho phép, và tiến độ không lùi", () => {
  let previous: readonly Job[] = sampleJobs;
  tickTimes(sampleJobs, 200, (jobs) => {
    assert.ok(jobs.filter(isRunning).length <= LIMITS.activeJobs);
    jobs.forEach((job, index) => {
      const before = previous[index];
      assert.ok(before && getProgress(job) >= getProgress(before), `${job.id} ${before?.state} → ${job.state}`);
      assert.ok(getProgress(job) <= 1);
    });
    previous = jobs;
  });
});

test("job đang chờ được bắt đầu khi có chỗ và chạy tới xong", () => {
  const jobs = tickTimes(sampleJobs, 200);
  const states = Object.fromEntries(jobs.map((job) => [job.id, job.state]));
  assert.equal(states["job-1040"], "DONE");
  assert.equal(states["job-1038"], "DEGRADED");
});

test("dịch lại thì chờ tới lượt, không chép lời lần nữa", () => {
  const degraded = sampleJobs.filter((job) => job.state === "DEGRADED");
  const [job] = degraded;
  assert.ok(job);
  const [retried] = tickTimes(retryJob(degraded, job.id), 1);
  assert.equal(retried?.state, "TRANSLATING");
  assert.equal(retried?.transcribedSegments, countSegments(job));
});
