"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/cn";

interface CodeBlockProps {
  fileName: string;
  /** Nội dung YAML. */
  code: string;
  /** Các dòng được làm nổi, đếm từ 1. */
  highlight?: { from: number; to: number };
}

const YAML_LINE = /^(\s*)([\w-]+)(:)(.*)$/;

function YamlLine({ line }: { line: string }) {
  const [, indent, key, colon, value] = YAML_LINE.exec(line) ?? [];
  if (key === undefined) {
    return line;
  }
  return (
    <>
      {indent}
      <span className="text-accent-glow">{key}</span>
      <span className="text-faint">{colon}</span>
      <span className="text-selected-fg">{value}</span>
    </>
  );
}

/** Khối cấu hình có tên tệp, số dòng, màu khóa và giá trị, nút chép. */
export function CodeBlock({ fileName, code, highlight }: CodeBlockProps) {
  const [copyState, setCopyState] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("done");
    } catch {
      // Trình duyệt chặn quyền chép, hoặc trang không chạy qua HTTPS.
      setCopyState("failed");
    }
  };

  return (
    <Card data-slot="code-block">
      <CardHeader>
        <p className="font-mono text-sm">{fileName}</p>
        <Button variant="ghost" size="sm" onClick={copy} onBlur={() => setCopyState("idle")}>
          {copyState === "done" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span role="status">
            {{ idle: "Chép", done: "Đã chép", failed: "Trình duyệt không cho chép" }[copyState]}
          </span>
        </Button>
      </CardHeader>
      <pre tabIndex={0} aria-label={fileName} className="overflow-x-auto py-4 font-mono text-sm leading-6">
        {code.split("\n").map((line, index) => {
          const number = index + 1;
          const isHighlighted = highlight && number >= highlight.from && number <= highlight.to;
          return (
            <code
              key={number}
              className={cn(
                "block min-w-fit border-l-2 px-4 transition-[background-color,border-color] duration-200",
                isHighlighted ? "border-accent-glow bg-accent-soft" : "border-transparent",
              )}
            >
              <span aria-hidden="true" className="mr-5 inline-block w-5 text-right text-faint select-none">
                {number}
              </span>
              <YamlLine line={line} />
            </code>
          );
        })}
      </pre>
    </Card>
  );
}
