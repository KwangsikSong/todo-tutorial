import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useTodos } from "@/hooks/use-todos";

beforeEach(() => {
  localStorage.clear();
});

describe("useTodos - 우선순위", () => {
  it("우선순위를 지정하지 않으면 기본값은 보통(medium)이다", async () => {
    const { result } = renderHook(() => useTodos());
    await waitFor(() => expect(result.current.loaded).toBe(true));

    act(() => {
      result.current.addTodo("우유 사기");
    });

    expect(result.current.todos[0].priority).toBe("medium");
  });

  it("지정한 우선순위(high/low)로 Todo가 생성된다", async () => {
    const { result } = renderHook(() => useTodos());
    await waitFor(() => expect(result.current.loaded).toBe(true));

    act(() => {
      result.current.addTodo("발표 준비", "high");
      result.current.addTodo("산책", "low");
    });

    expect(result.current.todos.find((t) => t.text === "발표 준비")?.priority).toBe(
      "high"
    );
    expect(result.current.todos.find((t) => t.text === "산책")?.priority).toBe(
      "low"
    );
  });

  it("priority 필드가 없는 기존 저장 데이터는 medium으로 보정되어 로드된다", async () => {
    localStorage.setItem(
      "todos",
      JSON.stringify([{ id: "legacy-1", text: "예전 할 일", completed: false }])
    );

    const { result } = renderHook(() => useTodos());
    await waitFor(() => expect(result.current.loaded).toBe(true));

    expect(result.current.todos[0].priority).toBe("medium");
  });

  it("추가한 우선순위는 localStorage에 저장되어 재마운트 후에도 유지된다", async () => {
    const first = renderHook(() => useTodos());
    await waitFor(() => expect(first.result.current.loaded).toBe(true));

    act(() => {
      first.result.current.addTodo("발표 준비", "high");
    });
    await waitFor(() =>
      expect(JSON.parse(localStorage.getItem("todos")!)).toHaveLength(1)
    );

    first.unmount();

    const second = renderHook(() => useTodos());
    await waitFor(() => expect(second.result.current.loaded).toBe(true));

    expect(second.result.current.todos[0].priority).toBe("high");
  });
});
