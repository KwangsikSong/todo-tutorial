import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoSort } from "@/components/todo-sort";

describe("TodoSort", () => {
  it("생성일순/이름순/마감일순 정렬 옵션을 렌더링한다", () => {
    render(<TodoSort value="created" onChange={vi.fn()} />);

    expect(screen.getByRole("radio", { name: "생성일순" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "이름순" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "마감일순" })).toBeInTheDocument();
  });

  it("현재 정렬 옵션만 active(선택) 상태로 구분된다", () => {
    render(<TodoSort value="name" onChange={vi.fn()} />);

    const name = screen.getByRole("radio", { name: "이름순" });
    const created = screen.getByRole("radio", { name: "생성일순" });

    // 선택된 버튼은 checked + active(default) 스타일
    expect(name).toBeChecked();
    expect(name).toHaveAttribute("data-variant", "default");
    // 선택되지 않은 버튼은 unchecked + outline 스타일
    expect(created).not.toBeChecked();
    expect(created).toHaveAttribute("data-variant", "outline");
  });

  it("정렬 옵션을 클릭하면 해당 값으로 onChange를 호출한다", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TodoSort value="created" onChange={onChange} />);

    await user.click(screen.getByRole("radio", { name: "이름순" }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith("name");
  });
});
