import { PRIORITIES } from "@/lib/types";
import type { Todo } from "@/lib/types";

const PRIORITY_RANK = Object.fromEntries(
  PRIORITIES.map((meta, index) => [meta.value, index])
);

/**
 * 우선순위 높은 순(high → medium → low)으로 정렬된 새 배열을 반환한다(원본 불변).
 */
export function sortTodosByPriority(todos: Todo[]): Todo[] {
  return [...todos].sort(
    (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );
}
