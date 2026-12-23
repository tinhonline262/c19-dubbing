"use client";

import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select, Switch } from "@/components/ui/field";
import { VOICES } from "@/lib/capacity";
import { PageHeader } from "./shell";

export function SettingsView() {
  const [email, setEmail] = useState("");
  const [voice, setVoice] = useState<string>("kokoro");
  const [notifiesDone, setNotifiesDone] = useState(true);
  const [notifiesProblem, setNotifiesProblem] = useState(true);
  const [emailError, setEmailError] = useState<string>();
  const [isSaved, setIsSaved] = useState(false);

  const save = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const needsEmail = notifiesDone || notifiesProblem;
    const error =
      needsEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Nhập email dạng ten@truong.edu.vn, hoặc tắt cả hai thông báo."
        : undefined;
    setEmailError(error);
    setIsSaved(!error);
  };

  return (
    <>
      <PageHeader title="Cài đặt" description="Áp dụng cho video tải lên sau này, không đổi video đã có." />
      <form noValidate onSubmit={save} onChange={() => setIsSaved(false)} className="grid max-w-2xl gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Lồng tiếng</CardTitle>
          </CardHeader>
          <CardContent className="md:p-6">
            <Field label="Giọng mặc định" hint="Giọng tự nhiên hơn thì đọc lâu hơn.">
              {(control) => (
                <Select {...control} value={voice} onChange={(event) => setVoice(event.target.value)}>
                  {VOICES.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Thông báo</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:p-6">
            <Switch label="Khi video xong" checked={notifiesDone} onCheckedChange={setNotifiesDone} />
            <Switch
              label="Khi video gặp lỗi"
              hint="Gồm cả lúc chưa dịch được."
              checked={notifiesProblem}
              onCheckedChange={setNotifiesProblem}
            />
            <Field label="Email nhận thông báo" error={emailError}>
              {(control) => (
                <Input
                  {...control}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              )}
            </Field>
          </CardContent>
        </Card>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit">Lưu cài đặt</Button>
          <p role="status" className="text-sm text-muted">
            {isSaved && "Đã nhận, nhưng chưa có máy chủ nên không lưu lại sau khi tải lại trang."}
          </p>
        </div>
      </form>
    </>
  );
}
