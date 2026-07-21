"use client";

import { useState } from "react";
import {
  CATEGORIES,
  DEFAULT_PRIORITY,
  PRIORITIES,
  type Category,
  type Priority,
} from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TodoInputProps {
  onAdd: (
    text: string,
    priority: Priority,
    dueDate?: string,
    category?: Category
  ) => void;
}

// 카테고리 선택 UI 전용 값 — 미선택("없음")은 Todo.category 도메인에 없는 화면 전용 상태라 분리한다.
type CategorySelection = Category | "none";
const NONE_CATEGORY = "none";
const CATEGORY_OPTIONS: { value: CategorySelection; label: string }[] = [
  { value: NONE_CATEGORY, label: "없음" },
  ...CATEGORIES.map(({ value, label }) => ({ value, label })),
];

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("");
  const [priority, setPriority] = useState<Priority>(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState<CategorySelection>(NONE_CATEGORY);

  function submit() {
    onAdd(
      value,
      priority,
      dueDate || undefined,
      category === NONE_CATEGORY ? undefined : category
    );
    setValue("");
    setPriority(DEFAULT_PRIORITY);
    setDueDate("");
    setCategory(NONE_CATEGORY);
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

      <div role="radiogroup" aria-label="카테고리" className="flex gap-1">
        {CATEGORY_OPTIONS.map((item) => {
          const selected = item.value === category;
          return (
            <Button
              key={item.value}
              type="button"
              size="sm"
              variant={selected ? "default" : "outline"}
              role="radio"
              aria-checked={selected}
              onClick={() => setCategory(item.value)}
            >
              {item.label}
            </Button>
          );
        })}
      </div>
    </form>
  );
}
