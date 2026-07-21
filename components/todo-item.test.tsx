import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TodoItem } from "@/components/todo-item";
import type { Todo } from "@/lib/types";

const todo: Todo = {
  id: "1",
  text: "우유 사기",
  completed: false,
  priority: "medium",
};

describe("TodoItem", () => {
  it("할 일 텍스트를 렌더링한다", () => {
    render(
      <TodoItem
        todo={todo}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    expect(screen.getByText("우유 사기")).toBeInTheDocument();
  });

  it.each([
    { priority: "high", label: "높음", styleClass: "text-destructive" },
    { priority: "medium", label: "보통", styleClass: "text-primary" },
    { priority: "low", label: "낮음", styleClass: "text-muted-foreground" },
  ] as const)(
    "우선순위가 $priority이면 '$label' 배지가 표시된다",
    ({ priority, label, styleClass }) => {
      render(
        <TodoItem
          todo={{ ...todo, priority }}
          onToggle={vi.fn()}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
        />
      );

      const badge = screen.getByText(label);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveClass(styleClass);
    }
  );

  it("체크박스를 클릭하면 onToggle이 호출된다", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();

    render(
      <TodoItem
        todo={todo}
        onToggle={onToggle}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    await user.click(screen.getByRole("checkbox"));

    expect(onToggle).toHaveBeenCalledWith("1");
  });

  it("삭제 버튼을 클릭하면 onDelete가 호출된다", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(
      <TodoItem
        todo={todo}
        onToggle={vi.fn()}
        onDelete={onDelete}
        onEdit={vi.fn()}
      />
    );

    await user.click(screen.getByRole("button", { name: "삭제" }));

    expect(onDelete).toHaveBeenCalledWith("1");
  });
});
