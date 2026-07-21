"use client"

import type { Todo } from "@/lib/types"
import { TodoItem } from "@/components/todo/todo-item"

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TodoList({ todos, onToggle, onRemove, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-muted-foreground py-6 text-center text-sm">
        할 일이 없습니다. 위에 입력해 보세요.
      </p>
    )
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
