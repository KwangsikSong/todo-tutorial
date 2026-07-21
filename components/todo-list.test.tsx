import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { TodoList } from "@/components/todo-list";

async function addTodo(user: ReturnType<typeof userEvent.setup>, text: string) {
  const input = screen.getByRole("textbox", { name: "새 할 일" });
  if (text) await user.type(input, text);
  await user.keyboard("{Enter}");
}

beforeEach(() => {
  localStorage.clear();
});

describe("TodoList", () => {
  it("입력 후 Enter를 누르면 목록에 추가된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "장보기");

    expect(screen.getByText("장보기")).toBeInTheDocument();
  });

  it("빈 입력 상태에서 Enter를 눌러도 추가되지 않는다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "");

    expect(
      screen.getByText("아직 할 일이 없습니다. 위에 입력해 추가해보세요.")
    ).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("체크박스를 클릭하면 완료 표시(취소선)가 된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "우유 사기");
    await user.click(screen.getByRole("checkbox"));

    expect(screen.getByText("우유 사기")).toHaveClass("line-through");
  });

  it("삭제 버튼을 클릭하면 해당 항목이 제거된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "우유 사기");
    await user.click(screen.getByRole("button", { name: "삭제" }));

    expect(screen.queryByText("우유 사기")).not.toBeInTheDocument();
  });

  it("우선순위를 선택하지 않고 추가하면 기본값인 '보통'으로 표시된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "장보기");

    const item = screen.getByText("장보기").closest("li");
    expect(within(item as HTMLElement).getByText("보통")).toBeInTheDocument();
  });

  it.each([
    { label: "높음" },
    { label: "낮음" },
  ])(
    "우선순위 '$label'을 선택해 추가하면 목록에 해당 우선순위가 표시된다",
    async ({ label }) => {
      const user = userEvent.setup();
      render(<TodoList />);

      await user.click(screen.getByRole("combobox", { name: "우선순위" }));
      await user.click(screen.getByRole("option", { name: label }));
      await addTodo(user, "발표 준비");

      const item = screen.getByText("발표 준비").closest("li");
      expect(item).not.toBeNull();
      expect(within(item as HTMLElement).getByText(label)).toBeInTheDocument();
    }
  );

  it("우선순위를 선택해 추가한 항목은 재마운트 후에도 우선순위가 유지된다", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<TodoList />);

    await user.click(screen.getByRole("combobox", { name: "우선순위" }));
    await user.click(screen.getByRole("option", { name: "높음" }));
    await addTodo(user, "발표 준비");

    unmount();
    render(<TodoList />);

    const item = await screen.findByText("발표 준비");
    expect(
      within(item.closest("li") as HTMLElement).getByText("높음")
    ).toBeInTheDocument();
  });

  it("새로고침(재마운트) 후에도 기존 목록이 유지된다", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<TodoList />);

    await addTodo(user, "복습하기");
    expect(screen.getByText("복습하기")).toBeInTheDocument();

    // 페이지 새로고침을 흉내내기 위해 컴포넌트를 언마운트 후 다시 마운트한다.
    // (상태는 사라지지만 localStorage는 남아있어야 한다)
    unmount();
    render(<TodoList />);

    expect(await screen.findByText("복습하기")).toBeInTheDocument();
  });
});
