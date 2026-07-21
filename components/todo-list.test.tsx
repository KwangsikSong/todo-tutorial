import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoList } from "@/components/todo-list";

// TodoList는 useTodos(localStorage)를 직접 사용하므로
// 입력 → 목록 → 영속화까지 전체 흐름을 통합으로 검증한다.

beforeEach(() => {
  localStorage.clear();
});

// 입력 필드에 텍스트를 입력하고 Enter로 제출하는 헬퍼
async function addTodo(user: ReturnType<typeof userEvent.setup>, text: string) {
  const input = screen.getByRole("textbox", { name: "새 할 일" });
  await user.type(input, `${text}{Enter}`);
}

describe("TodoList 검증 체크리스트", () => {
  it('1. 입력 필드에 "장보기" 입력 후 Enter → 목록에 추가됨', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "장보기");

    expect(await screen.findByText("장보기")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("2. 빈 입력 상태에서 Enter → Todo가 추가되지 않음", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    // 로드 완료 후 빈 상태 메시지가 나타나는지 먼저 확인
    expect(
      await screen.findByText(/아직 할 일이 없습니다/)
    ).toBeInTheDocument();

    const input = screen.getByRole("textbox", { name: "새 할 일" });
    await user.type(input, "{Enter}");

    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    expect(screen.getByText(/아직 할 일이 없습니다/)).toBeInTheDocument();
  });

  it("3. 체크박스 클릭 → 완료 표시(취소선)", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await addTodo(user, "장보기");
    await screen.findByText("장보기");

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(screen.getByText("장보기")).toHaveClass("line-through");
  });

  it("4. 삭제 버튼 클릭 → 해당 항목 제거", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await addTodo(user, "장보기");
    await screen.findByText("장보기");

    await user.click(screen.getByRole("button", { name: "삭제" }));

    expect(screen.queryByText("장보기")).not.toBeInTheDocument();
    expect(
      await screen.findByText(/아직 할 일이 없습니다/)
    ).toBeInTheDocument();
  });

  it("6. 우선순위(높음) 선택 후 추가 → 목록에 우선순위가 표시됨", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await user.click(screen.getByRole("radio", { name: "높음" }));
    await addTodo(user, "장보기");

    const item = await screen.findByRole("listitem");
    expect(item).toHaveTextContent("장보기");
    expect(item).toHaveTextContent("높음");
  });

  it("7. 우선순위 미선택 시 기본값(보통)으로 추가됨", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "장보기");

    const item = await screen.findByRole("listitem");
    expect(item).toHaveTextContent("보통");
  });

  it("5. 페이지 새로고침 → 기존 목록 유지", async () => {
    const user = userEvent.setup();

    // 첫 렌더에서 항목 추가 → localStorage에 저장됨
    const { unmount } = render(<TodoList />);
    await addTodo(user, "장보기");
    await screen.findByText("장보기");
    unmount();

    // 새로고침을 시뮬레이션: 새 인스턴스를 마운트하면 localStorage에서 다시 로드
    render(<TodoList />);

    expect(await screen.findByText("장보기")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });
});

// Todo 5개(완료1/완료2/미완료1/미완료2/미완료3)를 추가하고 "완료1","완료2"를 완료 처리하는 헬퍼.
// 최신 항목이 목록 맨 위에 추가되므로 체크박스는 뒤쪽 두 개(checkboxes[3], checkboxes[4])가 "완료1","완료2"에 해당한다.
async function seedFiveTodos(user: ReturnType<typeof userEvent.setup>) {
  await addTodo(user, "완료1");
  await addTodo(user, "완료2");
  await addTodo(user, "미완료1");
  await addTodo(user, "미완료2");
  await addTodo(user, "미완료3");

  const checkboxes = screen.getAllByRole("checkbox");
  await user.click(checkboxes[3]);
  await user.click(checkboxes[4]);
}

describe("Todo 필터링", () => {
  it("1. '전체' 필터 선택 → Todo 5개(완료 2, 미완료 3)가 모두 표시된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await seedFiveTodos(user);

    await user.click(screen.getByRole("radio", { name: "전체" }));

    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("2. '진행중' 필터 선택 → 미완료 3개만 표시된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await seedFiveTodos(user);

    await user.click(screen.getByRole("radio", { name: "진행중" }));

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    items.forEach((item) => {
      expect(item.querySelector('[role="checkbox"]')).toHaveAttribute(
        "aria-checked",
        "false"
      );
    });
  });

  it("3. '완료' 필터 선택 → 완료 2개만 표시된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await seedFiveTodos(user);

    await user.click(screen.getByRole("radio", { name: "완료" }));

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    items.forEach((item) => {
      expect(item.querySelector('[role="checkbox"]')).toHaveAttribute(
        "aria-checked",
        "true"
      );
    });
  });

  it("4. Todo가 0개일 때 '진행중' 필터 선택 → 빈 목록 메시지가 표시된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await screen.findByText(/아직 할 일이 없습니다/);

    await user.click(screen.getByRole("radio", { name: "진행중" }));

    expect(screen.getByText(/아직 할 일이 없습니다/)).toBeInTheDocument();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("5. '완료' 필터 선택 중 완료 항목을 미완료로 변경 → 목록에서 사라진다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await addTodo(user, "장보기");
    await screen.findByText("장보기");

    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(screen.getByRole("radio", { name: "완료" }));
    expect(screen.getByText("장보기")).toBeInTheDocument();

    await user.click(checkbox);

    expect(screen.queryByText("장보기")).not.toBeInTheDocument();
  });

  it("6. 현재 선택된 필터 버튼에 active 스타일(aria-checked)이 적용된다", async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const all = screen.getByRole("radio", { name: "전체" });
    const active = screen.getByRole("radio", { name: "진행중" });
    const completed = screen.getByRole("radio", { name: "완료" });

    // 기본 필터는 '전체'
    expect(all).toHaveAttribute("aria-checked", "true");
    expect(active).toHaveAttribute("aria-checked", "false");
    expect(completed).toHaveAttribute("aria-checked", "false");

    await user.click(completed);

    expect(all).toHaveAttribute("aria-checked", "false");
    expect(active).toHaveAttribute("aria-checked", "false");
    expect(completed).toHaveAttribute("aria-checked", "true");
  });
});
