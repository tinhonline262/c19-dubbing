"use client";

import { Download } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Section, SectionHeading } from "@/components/site/section";
import { Accordion } from "@/components/ui/accordion";
import { Badge, StatusDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { Dialog } from "@/components/ui/dialog";
import { Alert, EmptyState, Progress, Skeleton } from "@/components/ui/feedback";
import { ConnectorGauge, PriorityMeter } from "@/components/ui/data";
import { Field, Input, Select, Switch } from "@/components/ui/field";
import { Scrubber } from "@/components/ui/scrubber";
import { Segmented } from "@/components/ui/segmented";
import { Table, Td, Th } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";

const VOICES = [
  { value: "piper", label: "Piper" },
  { value: "kokoro", label: "Kokoro" },
] as const;

function Specimen({ title, usage, children }: { title: string; usage: string; children: ReactNode }) {
  return (
    <li className="frame-pad grid gap-x-12 gap-y-6 border-b py-10 last:border-b-0 lg:grid-cols-[18rem_1fr]">
      <div className="grid content-start gap-2">
        <h3 className="text-heading">{title}</h3>
        <p className="text-sm text-muted">{usage}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

export function ComponentGallery() {
  const [voice, setVoice] = useState<(typeof VOICES)[number]["value"]>("piper");
  const [isNotified, setIsNotified] = useState(true);
  const [level, setLevel] = useState(60);

  return (
    <Section>
      <SectionHeading eyebrow="Thư viện" title="Thành phần" />
      <ul className="border-t">
        <Specimen title="Nút" usage="Mỗi vùng chỉ một nút chính. Nhãn là động từ nói rõ việc sẽ xảy ra.">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Tải video lên</Button>
            <Button variant="secondary">
              <Download aria-hidden="true" /> Tải phụ đề
            </Button>
            <Button variant="ghost">Hủy</Button>
            <Button variant="danger">Xóa video</Button>
            <Button disabled>Không bấm được</Button>
            <Button size="sm">Nhỏ</Button>
            <Button size="lg">Lớn</Button>
          </div>
        </Specimen>
        <Specimen title="Nhãn trạng thái" usage="Luôn có chữ. Màu chỉ giúp nhận ra nhanh hơn.">
          <div className="flex flex-wrap gap-3">
            <Badge>
              <StatusDot active={false} /> Chờ
            </Badge>
            <Badge tone="accent">
              <StatusDot active /> Đang xử lý
            </Badge>
            <Badge tone="danger">Lỗi</Badge>
          </div>
        </Specimen>
        <Specimen title="Chọn một" usage="Hai tới bốn lựa chọn ngắn, thấy kết quả ngay. Nhiều hơn thì dùng ô chọn.">
          <Segmented label="Giọng đọc" options={VOICES} value={voice} onValueChange={setVoice} />
        </Specimen>
        <Specimen title="Số liệu" usage="Thanh cho tỷ lệ, vạch cho thứ đang vơi dần, thanh kéo để chọn. Số luôn có đơn vị.">
          <div className="grid max-w-md gap-7">
            <PriorityMeter label="Chỗ trống đã dùng" display={`${level}%`} value={level / 100} />
            <ConnectorGauge label="Đoạn 3" display={`hạn ${Math.round(level * 0.3)} giây`} value={level / 100} />
            <Scrubber label="Mức" value={level} min={0} max={100} step={1} onValueChange={setLevel} valueText={`${level}%`} />
          </div>
        </Specimen>
        <Specimen title="Khối mã" usage="Trích cấu hình, luôn kèm tên tệp. Làm nổi đúng dòng đang nói tới.">
          <div className="max-w-md">
            <CodeBlock fileName="application.yml" code={"c19:\n  dispatch:\n    lease: 30s"} highlight={{ from: 3, to: 3 }} />
          </div>
        </Specimen>
        <Specimen title="Biểu mẫu" usage="Nhãn nằm trên ô. Lỗi thay chỗ gợi ý và nói cách sửa.">
          <div className="grid max-w-md gap-6">
            <Field label="Tên bài giảng" hint="Hiện trong danh sách video.">
              {(control) => <Input {...control} placeholder="Mạng máy tính, buổi 3" />}
            </Field>
            <Field label="Địa chỉ email" error="Thiếu phần sau dấu @.">
              {(control) => <Input {...control} type="email" defaultValue="giangvien@" />}
            </Field>
            <Field label="Giọng đọc">
              {(control) => (
                <Select {...control}>
                  <option>Piper, đọc nhanh</option>
                  <option>Kokoro, tự nhiên hơn</option>
                </Select>
              )}
            </Field>
            <Switch
              label="Báo khi xong"
              hint="Gửi email khi video xử lý xong."
              checked={isNotified}
              onCheckedChange={setIsNotified}
            />
          </div>
        </Specimen>
        <Specimen title="Thẻ và tiến độ" usage="Gom một đối tượng, không lồng thẻ trong thẻ.">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>bai-giang.mp4</CardTitle>
              <Badge tone="accent">Đọc tiếng Anh</Badge>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Progress label="Tiến độ bai-giang.mp4" value={0.64} />
              <p className="text-sm text-muted">Xong 6 trên 10 đoạn</p>
            </CardContent>
          </Card>
        </Specimen>
        <Specimen title="Bảng" usage="Dữ liệu cần so theo cột. Tự cuộn ngang trên màn hình hẹp.">
          <Card>
            <Table aria-label="Ví dụ bảng">
              <thead>
                <tr>
                  <Th>Đoạn</Th>
                  <Th>Máy</Th>
                  <Th>Thời gian</Th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <Td>1</Td>
                  <Td className="font-mono">laptop-2</Td>
                  <Td>22 giây</Td>
                </tr>
                <tr>
                  <Td className="border-b-0">2</Td>
                  <Td className="border-b-0 font-mono">laptop-3</Td>
                  <Td className="border-b-0">24 giây</Td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </Specimen>
        <Specimen title="Thẻ chuyển" usage="Các phần ngang hàng của cùng một đối tượng.">
          <Tabs
            label="Ví dụ thẻ chuyển"
            tabs={[
              { value: "result", label: "Kết quả", content: <p className="text-muted">Video và phụ đề.</p> },
              { value: "log", label: "Nhật ký", content: <p className="text-muted">Các bước đã chạy.</p> },
            ]}
          />
        </Specimen>
        <Specimen title="Thông báo" usage="Nói điều đã xảy ra và cách xử lý, không xin lỗi chung chung.">
          <div className="grid gap-3">
            <Alert title="Đang dùng dữ liệu mẫu" />
            <Alert tone="danger" title="Chưa dịch được bài này" action={<Button size="sm">Dịch lại</Button>}>
              Dịch vụ dịch không trả lời. Bạn vẫn tải được video gốc và phụ đề Việt.
            </Alert>
          </div>
        </Specimen>
        <Specimen title="Trống và đang tải" usage="Trang trống chỉ ra việc làm đầu tiên. Khung tải giữ đúng chỗ của nội dung.">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <EmptyState
                title="Chưa có video nào"
                description="Tải bài giảng đầu tiên lên để bắt đầu."
                action={<Button size="sm">Tải video lên</Button>}
              />
            </Card>
            <Card>
              <CardContent className="grid gap-3">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </CardContent>
            </Card>
          </div>
        </Specimen>
        <Specimen title="Hộp thoại" usage="Việc cần làm xong trước khi quay lại trang. Đóng được bằng Esc.">
          <Dialog
            title="Xóa bai-giang.mp4?"
            description="Video gốc và bản tiếng Anh đều bị xóa. Không khôi phục được."
            trigger={<Button variant="secondary">Mở hộp thoại</Button>}
          >
            <Button variant="danger" className="justify-self-end">
              Xóa video
            </Button>
          </Dialog>
        </Specimen>
        <Specimen title="Mở rộng" usage="Câu trả lời dài mà không phải ai cũng cần đọc.">
          <Accordion
            items={[{ id: "example", title: "Một máy tắt thì sao?", content: "Đoạn đang làm được giao cho máy khác." }]}
          />
        </Specimen>
      </ul>
    </Section>
  );
}
