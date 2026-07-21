"use client";

import { useState } from "react";
import { DEFAULT_PRIORITY, PRIORITIES, type Priority } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TodoInputProps {
  onAdd: (text: string, priority: Priority, dueDate?: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("");
  const [priority, setPriority] = useState<Priority>(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState("");

  function submit() {
    onAdd(value, priority, dueDate || undefined);
    setValue("");
    setPriority(DEFAULT_PRIORITY);
    setDueDate("");
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    submit();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        // 마감일 입력이 추가되며 텍스트류 필드가 2개가 되어 Enter 암묵적 제출이 더 이상 동작하지 않아 직접 처리한다
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        }}
        placeholder="할 일을 입력하고 Enter를 누르세요"
        aria-label="새 할 일"
      />

      <Input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        aria-label="마감일"
        className="w-fit"
      />

      <div role="radiogroup" aria-label="우선순위" className="flex gap-1">
        {PRIORITIES.map((item) => {
          const selected = item.value === priority;
          return (
            <Button
              key={item.value}
              type="button"
              size="sm"
              variant={selected ? "default" : "outline"}
              role="radio"
              aria-checked={selected}
              onClick={() => setPriority(item.value)}
            >
              {item.label}
            </Button>
          );
        })}
      </div>
    </form>
  );
}
