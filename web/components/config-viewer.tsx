"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";

// Trích từ cấu hình mặc định trong docs/design.md
const CONFIG = `c19:
  ldtp:
    window-bytes: 2097152
    idle-timeout: 30s
  dispatch:
    lease: 30s
    heartbeat: 10s
    max-attempts: 3
  jobs:
    max-active-per-user: 2
    retention: 7d
  llm:
    api-key: \${LLM_API_KEY}
    timeout: 60s
    retries: 2`.split("\n");

const RULES = [
  {
    title: "Đứt mạng chỉ gửi lại tối đa 2 MiB",
    description: "Máy chủ xác nhận sau khi đã ghi xuống đĩa. Nối lại thì gửi tiếp từ chỗ đã xác nhận.",
    from: 2,
    to: 4,
  },
  {
    title: "Máy hỏng không giữ việc quá 30 giây",
    description: "Mỗi đoạn được cho mượn có thời hạn. Hết hạn thì giao cho máy khác, tối đa ba lần.",
    from: 5,
    to: 8,
  },
  {
    title: "Tệp của bạn tự xóa sau 7 ngày",
    description: "Mỗi người có tối đa hai video đang xử lý, nên không ai chiếm hết hàng đợi.",
    from: 9,
    to: 11,
  },
  {
    title: "Dịch vụ dịch lỗi không làm mất bài",
    description: "Thử lại hai lần rồi dừng. Bạn vẫn tải được video gốc và phụ đề Việt, và dịch lại sau.",
    from: 12,
    to: 15,
  },
] as const;

/** Chọn một quy tắc để thấy đúng dòng cấu hình đứng sau nó. */
export function ConfigViewer() {
  const [selected, setSelected] = useState(0);
  const rule = RULES[selected] ?? RULES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1fr]">
      <ul data-reveal className="border-b lg:border-r lg:border-b-0">
        {RULES.map((item, index) => (
          <li key={item.title} className="border-b last:border-b-0">
            <button
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={cn(
                "frame-pad grid w-full gap-2 border-l-2 border-transparent py-7 text-left transition-colors hover:bg-white/3",
                index === selected ? "border-accent-glow" : "text-white/75",
              )}
            >
              <span className="text-heading">{item.title}</span>
              <span className="max-w-[48ch] text-white/70">{item.description}</span>
            </button>
          </li>
        ))}
      </ul>
      <div data-reveal className="frame-pad grid grid-cols-1 items-center py-12">
        <Card>
          <CardHeader>
            <CardTitle className="font-mono text-sm">application.yml</CardTitle>
          </CardHeader>
          <pre className="overflow-x-auto py-4 font-mono text-sm leading-7">
            {CONFIG.map((line, index) => {
              const number = index + 1;
              const isHighlighted = number >= rule.from && number <= rule.to;
              return (
                <code
                  key={number}
                  className={cn(
                    "block min-w-fit px-4 transition-colors duration-200",
                    isHighlighted ? "bg-accent-soft text-ink" : "text-muted",
                  )}
                >
                  <span aria-hidden="true" className="mr-5 inline-block w-5 text-right text-faint select-none">
                    {number}
                  </span>
                  {line}
                </code>
              );
            })}
          </pre>
        </Card>
      </div>
    </div>
  );
}
