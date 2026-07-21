import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TodoInput } from "@/components/todo-input";

describe("TodoInput - 우선순위", () => {
  it("우선순위 선택 없이 제출하면 기본값 medium으로 onAdd가 호출된다", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoInput onAdd={onAdd} />);

    await user.type(screen.getByRole("textbox", { name: "새 할 일" }), "장보기");
    await user.keyboard("{Enter}");

    expect(onAdd).toHaveBeenCalledWith("장보기", "medium");
  });

  it("우선순위를 '낮음'으로 바꾸고 제출하면 low로 onAdd가 호출된다", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoInput onAdd={onAdd} />);

    await user.click(screen.getByRole("combobox", { name: "우선순위" }));
    await user.click(screen.getByRole("option", { name: "낮음" }));
    await user.type(screen.getByRole("textbox", { name: "새 할 일" }), "산책");
    await user.keyboard("{Enter}");

    expect(onAdd).toHaveBeenCalledWith("산책", "low");
  });

  it("제출 후에도 선택한 우선순위가 유지된다 (다음 항목에도 이어서 적용)", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoInput onAdd={onAdd} />);

    await user.click(screen.getByRole("combobox", { name: "우선순위" }));
    await user.click(screen.getByRole("option", { name: "높음" }));

    const input = screen.getByRole("textbox", { name: "새 할 일" });
    await user.type(input, "첫번째");
    await user.keyboard("{Enter}");
    await user.type(input, "두번째");
    await user.keyboard("{Enter}");

    expect(onAdd).toHaveBeenNthCalledWith(1, "첫번째", "high");
    expect(onAdd).toHaveBeenNthCalledWith(2, "두번째", "high");
  });
});
