"use client";

import { useState } from "react";
import {
  DEFAULT_SORT,
  type CategoryFilter,
  type SortOption,
  type TodoFilter as TodoFilterValue,
} from "@/lib/types";
import { useTodos } from "@/hooks/use-todos";
import { TodoInput } from "@/components/todo-input";
import { TodoSearch } from "@/components/todo-search";
import { TodoFilter } from "@/components/todo-filter";
import { TodoCategoryFilter } from "@/components/todo-category-filter";
import { TodoSort } from "@/components/todo-sort";
import { TodoItem } from "@/components/todo-item";

export function TodoList() {
  const { todos, loaded, addTodo, toggleTodo, deleteTodo, editTodo } =
    useTodos();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TodoFilterValue>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [sort, setSort] = useState<SortOption>(DEFAULT_SORT);

  const filteredTodos = todos.filter((todo) => {
    const keyword = search.trim().toLowerCase();
    if (keyword && !todo.text.toLowerCase().includes(keyword)) return false;
    if (categoryFilter !== "all" && todo.category !== categoryFilter)
      return false;
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // 원본 배열은 그대로 두고 복사본을 정렬한다
  const visibleTodos = [...filteredTodos].sort((a, b) => {
    if (sort === "name") return a.text.localeCompare(b.text, "ko");
    if (sort === "dueDate") {
      // 마감일 없는 항목은 항상 뒤로 보낸다
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    }
    return b.createdAt - a.createdAt;
  });

  return (
    <div className="flex flex-col gap-4">
      <TodoInput onAdd={addTodo} />

      <TodoSearch value={search} onChange={setSearch} />
      <TodoFilter value={filter} onChange={setFilter} />
      <TodoCategoryFilter
        value={categoryFilter}
        onChange={setCategoryFilter}
      />
      <TodoSort value={sort} onChange={setSort} />

      {loaded && visibleTodos.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          아직 할 일이 없습니다. 위에 입력해 추가해보세요.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
