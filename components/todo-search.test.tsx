import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoSearch } from "@/components/todo-search";

describe("TodoSearch", () => {
  it("검색 입력 필드를 렌더링한다", () => {
    render(<TodoSearch value="" onChange={vi.fn()} />);

    expect(
      screen.getByRole("searchbox", { name: "검색" })
    ).toBeInTheDocument();
  });

  it("입력값을 그대로 표시한다", () => {
    render(<TodoSearch value="회의" onChange={vi.fn()} />);

    expect(screen.getByRole("searchbox", { name: "검색" })).toHaveValue(
      "회의"
    );
  });

  it("입력하면 현재 값으로 onChange가 호출된다", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TodoSearch value="" onChange={onChange} />);

    await user.type(screen.getByRole("searchbox", { name: "검색" }), "회");

    expect(onChange).toHaveBeenCalledExactlyOnceWith("회");
  });
});
