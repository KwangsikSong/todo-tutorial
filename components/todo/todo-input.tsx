"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

interface TodoInputProps {
  onAdd: (text: string) => void
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("")

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return
    onAdd(value)
    setValue("")
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="할 일을 입력하고 Enter를 누르세요"
      aria-label="새 할 일"
      className={cn(
        "border-border bg-background placeholder:text-muted-foreground w-full rounded-2xl border px-4 py-2.5 text-sm outline-none transition-all",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
      )}
    />
  )
}
