"use client";

import { createContext, use, useEffect, useReducer, type Dispatch, type ReactNode } from "react";
import { retryJob, sampleJobs, sampleWorkers, tickJobs, type Job, type WorkerInfo } from "@/lib/workspace";

const TICK_MS = 1500;

interface WorkspaceState {
  jobs: readonly Job[];
  workers: readonly WorkerInfo[];
}

type WorkspaceAction = { type: "tick" } | { type: "retry"; id: string } | { type: "remove"; id: string };

function reduce(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case "tick":
      return { ...state, jobs: tickJobs(state.jobs) };
    case "retry":
      return { ...state, jobs: retryJob(state.jobs, action.id) };
    case "remove":
      return { ...state, jobs: state.jobs.filter((job) => job.id !== action.id) };
  }
}

const WorkspaceContext = createContext<(WorkspaceState & { dispatch: Dispatch<WorkspaceAction> }) | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reduce, { jobs: sampleJobs, workers: sampleWorkers });

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        dispatch({ type: "tick" });
      }
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, []);

  return <WorkspaceContext value={{ ...state, dispatch }}>{children}</WorkspaceContext>;
}

export function useWorkspace() {
  const workspace = use(WorkspaceContext);
  if (!workspace) {
    throw new Error("useWorkspace phải nằm trong WorkspaceProvider");
  }
  return workspace;
}
