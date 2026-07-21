"use client"

import { useTodos } from "@/hooks/use-todos"
import { TodoInput } from "@/components/todo/todo-input"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, add, toggle, remove, edit } = useTodos()

  return (
    <div className="flex flex-col gap-4">
      <TodoInput onAdd={add} />
      <TodoList todos={todos} onToggle={toggle} onRemove={remove} onEdit={edit} />
    </div>
  )
}
