import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriorityMeter } from "@/components/ui/data";
import { formatClock } from "@/lib/format";
import { LECTURE } from "@/lib/lecture";

const SENTENCES = LECTURE.slice(0, 4);

/** Kết quả chép lời của bài mẫu: mốc đầu, mốc cuối và lời Việt. */
export function TranscriptSample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lời đã chép</CardTitle>
        <Badge>Bài mẫu</Badge>
      </CardHeader>
      <ol className="divide-y">
        {SENTENCES.map((sentence) => (
          <li key={sentence.id} className="grid grid-cols-[6rem_1fr] gap-3 px-4 py-3">
            <span className="font-mono text-sm text-accent-fg tabular-nums">
              {formatClock(sentence.startMs / 1000)}–{formatClock(sentence.endMs / 1000)}
            </span>
            <span className="text-white/80">{sentence.source}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}

/** Từng câu tiếng Anh dùng bao nhiêu chỗ trống của câu gốc. */
export function SynthesisSample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tiếng Anh vừa chỗ trống</CardTitle>
        <Badge>Bài mẫu</Badge>
      </CardHeader>
      <CardContent>
        <ol className="grid gap-4">
          {SENTENCES.map((sentence, index) => (
            <li key={sentence.id} className="grid gap-2">
              <p lang="en" className="serif-accent text-lead">
                {sentence.target}
              </p>
              <PriorityMeter
                label={`Câu ${index + 1}`}
                display={`${sentence.speed.toLocaleString("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×, lệch ${Math.round(sentence.driftMs)} ms`}
                value={(sentence.dubEndMs - sentence.dubStartMs) / sentence.slotMs}
              />
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
