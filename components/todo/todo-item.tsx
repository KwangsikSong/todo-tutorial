"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"

import type { Todo } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TodoItem({ todo, onToggle, onRemove, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  function startEditing() {
    setDraft(todo.text)
    setIsEditing(true)
  }

  function commit() {
    onEdit(todo.id, draft)
    setIsEditing(false)
  }

  function cancel() {
    setDraft(todo.text)
    setIsEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      commit()
    } else if (e.key === "Escape") {
      cancel()
    }
  }

  return (
    <li className="border-border flex items-center gap-3 border-b py-2.5 last:border-b-0">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={todo.completed ? "완료 취소" : "완료로 표시"}
        className="border-border size-4 shrink-0 rounded accent-current"
      />

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commit}
          className={cn(
            "border-border bg-background flex-1 rounded-lg border px-2 py-1 text-sm outline-none",
            "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          )}
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className={cn(
            "flex-1 cursor-text truncate text-sm",
            todo.completed && "text-muted-foreground line-through"
          )}
        >
          {todo.text}
        </span>
      )}

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="삭제"
        onClick={() => onRemove(todo.id)}
      >
        <X />
      </Button>
    </li>
  )
}
