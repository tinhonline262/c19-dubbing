"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const NODES = [
  { id: "browser", column: 0, title: "Trình duyệt", detail: "tải lên, tiến độ, kết quả" },
  { id: "cli", column: 0, title: "Dòng lệnh", detail: "tải lên, tải xuống" },
  { id: "coordinator", column: 1, title: "Máy điều phối", detail: "giữ job, dịch, giao việc" },
  { id: "worker-1", column: 2, title: "laptop-2", detail: "tách, chép, đọc, ghép" },
  { id: "worker-2", column: 2, title: "laptop-3", detail: "tách, chép, đọc, ghép" },
  { id: "worker-3", column: 2, title: "laptop-4", detail: "tách, chép, đọc, ghép" },
] as const;

type NodeId = (typeof NODES)[number]["id"];

const LINKS: readonly { from: NodeId; to: NodeId; channel: "file" | "command" }[] = [
  { from: "browser", to: "coordinator", channel: "command" },
  { from: "cli", to: "coordinator", channel: "file" },
  { from: "coordinator", to: "worker-1", channel: "file" },
  { from: "coordinator", to: "worker-2", channel: "command" },
  { from: "coordinator", to: "worker-3", channel: "file" },
];

/** Đường cong nối hai ô: đi ngang khi các cột nằm cạnh nhau, đi dọc khi chúng xếp chồng. */
function connect(container: DOMRect, from: DOMRect, to: DOMRect): string {
  const isSideBySide = to.left >= from.right;
  const startX = (isSideBySide ? from.right : from.left + from.width / 2) - container.left;
  const startY = (isSideBySide ? from.top + from.height / 2 : from.bottom) - container.top;
  const endX = (isSideBySide ? to.left : to.left + to.width / 2) - container.left;
  const endY = (isSideBySide ? to.top + to.height / 2 : to.top) - container.top;
  const middleX = (startX + endX) / 2;
  const middleY = (startY + endY) / 2;
  return isSideBySide
    ? `M${startX},${startY} C${middleX},${startY} ${middleX},${endY} ${endX},${endY}`
    : `M${startX},${startY} C${startX},${middleY} ${endX},${middleY} ${endX},${endY}`;
}

/** Các máy và hai kênh nối chúng; vệt sáng phỏng theo AnimatedBeam của motion-primitives-website (MIT). */
export function ArchitectureDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const observer = new ResizeObserver(() => {
      const bounds = container.getBoundingClientRect();
      const boundsOf = (id: NodeId) =>
        container.querySelector(`[data-node="${id}"]`)?.getBoundingClientRect() ?? bounds;
      setPaths(LINKS.map((link) => connect(bounds, boundsOf(link.from), boundsOf(link.to))));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <figure>
      <div ref={containerRef} className="relative grid gap-14 md:grid-cols-[1fr_1.2fr_1fr] md:gap-24 lg:gap-36">
        <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none">
          {paths.map((path, index) => {
            const link = LINKS[index];
            return (
              <g key={index} strokeWidth="1.5">
                <path d={path} className="stroke-line-strong" />
                <path
                  d={path}
                  pathLength={100}
                  strokeDasharray="14 86"
                  strokeLinecap="round"
                  className={cn(
                    "animate-[beam_2.6s_linear_infinite] drop-shadow-[0_0_6px_var(--color-accent)]",
                    link?.channel === "file" ? "stroke-accent-fg" : "stroke-muted",
                  )}
                  style={{ animationDelay: `${index * -0.7}s` }}
                />
              </g>
            );
          })}
        </svg>
        {[0, 1, 2].map((column) => (
          <ul key={column} className="relative flex justify-center gap-3 md:flex-col md:gap-8">
            {NODES.filter((node) => node.column === column).map((node) => (
              <li
                key={node.id}
                data-node={node.id}
                className={cn(
                  "grid flex-1 content-center gap-1 border bg-surface p-3 md:flex-none md:p-5",
                  column === 1 && "border-accent/60 bg-accent-soft md:py-10",
                )}
              >
                <span className={cn("font-medium", column === 2 && "font-mono")}>{node.title}</span>
                <span className="text-xs text-muted md:text-sm">{node.detail}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <figcaption className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-0.5 w-6 bg-accent-fg" /> Tệp, qua giao thức LDTP
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-0.5 w-6 bg-muted" /> Lệnh và tiến độ, qua HTTPS và gRPC
        </span>
      </figcaption>
    </figure>
  );
}
