"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Priority } from "@/lib/types";

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  high: "높음",
  medium: "보통",
  low: "낮음",
};

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    onAdd(value, priority);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="할 일을 입력하고 Enter를 누르세요"
        aria-label="새 할 일"
        className="flex-1"
      />

      <Select
        value={priority}
        onValueChange={(value) => setPriority(value as Priority)}
      >
        <SelectTrigger aria-label="우선순위">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(PRIORITY_LABELS) as Priority[]).map((key) => (
            <SelectItem key={key} value={key}>
              {PRIORITY_LABELS[key]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </form>
  );
}
