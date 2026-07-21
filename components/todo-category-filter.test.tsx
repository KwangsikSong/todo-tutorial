import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoCategoryFilter } from "@/components/todo-category-filter";

describe("TodoCategoryFilter", () => {
  it("전체/업무/개인/쇼핑 네 개의 필터를 렌더링한다", () => {
    render(<TodoCategoryFilter value="all" onChange={vi.fn()} />);

    expect(screen.getByRole("radio", { name: "전체" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "업무" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "개인" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "쇼핑" })).toBeInTheDocument();
  });

  it("현재 필터 버튼만 active(선택) 상태로 구분된다", () => {
    render(<TodoCategoryFilter value="work" onChange={vi.fn()} />);

    const work = screen.getByRole("radio", { name: "업무" });
    const all = screen.getByRole("radio", { name: "전체" });

    expect(work).toBeChecked();
    expect(work).toHaveAttribute("data-variant", "default");
    expect(all).not.toBeChecked();
    expect(all).toHaveAttribute("data-variant", "outline");
  });

  it("필터를 클릭하면 해당 값으로 onChange를 호출한다", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TodoCategoryFilter value="all" onChange={onChange} />);

    await user.click(screen.getByRole("radio", { name: "업무" }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith("work");
  });
});
