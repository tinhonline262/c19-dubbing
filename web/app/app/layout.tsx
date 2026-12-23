import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { WorkspaceProvider } from "@/components/dashboard/workspace-provider";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Dashboard c19" },
  robots: { index: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <WorkspaceProvider>
      <DashboardShell>{children}</DashboardShell>
    </WorkspaceProvider>
  );
}
