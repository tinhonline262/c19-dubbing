"use client";

import { Badge, StatusDot } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/feedback";
import { Table, Td, Th } from "@/components/ui/table";
import { PageHeader } from "./shell";
import { useWorkspace } from "./workspace-provider";

export function WorkersView() {
  const { workers } = useWorkspace();
  const offline = workers.filter((worker) => !worker.isOnline);

  return (
    <>
      <PageHeader
        title="Máy xử lý"
        description="Máy có khóa hợp lệ tự nối vào và xin việc. Thêm máy không phải sửa cấu hình ở đây."
      />
      {offline.length > 0 && (
        <Alert title={`${offline.map((worker) => worker.name).join(", ")} đang mất kết nối`}>
          Đoạn máy đó giữ đã được giao cho máy khác. Bật lại máy thì nó tự nhận việc tiếp.
        </Alert>
      )}
      <Card>
        <Table aria-label="Danh sách máy xử lý">
          <thead>
            <tr>
              <Th>Máy</Th>
              <Th>Kết nối</Th>
              <Th>Làm được</Th>
              <Th>Luồng CPU</Th>
              <Th>Đoạn đã xong</Th>
            </tr>
          </thead>
          <tbody>
            {workers.map((worker) => (
              <tr key={worker.name} className="last:[&_td]:border-b-0">
                <Td className="font-mono">{worker.name}</Td>
                <Td>
                  <Badge tone={worker.isOnline ? "accent" : "neutral"}>
                    <StatusDot active={worker.isOnline} /> {worker.isOnline ? "Đang nối" : "Mất kết nối"}
                  </Badge>
                </Td>
                <Td>
                  <span className="flex flex-wrap gap-1.5">
                    {worker.capabilities.map((capability) => (
                      <Badge key={capability} className="font-mono">
                        {capability}
                      </Badge>
                    ))}
                  </span>
                </Td>
                <Td className="font-mono text-muted">{worker.threads}</Td>
                <Td className="font-mono text-muted">{worker.completedSegments}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
      <p className="max-w-[62ch] text-sm text-faint">
        <span className="font-mono">vi</span> là chép lời tiếng Việt. <span className="font-mono">en-ljspeech</span> là
        giọng Piper, <span className="font-mono">en-kokoro</span> là giọng Kokoro.
      </p>
    </>
  );
}
