export type Priority = "high" | "medium" | "low";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  /** ISO 날짜 문자열(YYYY-MM-DD). 마감일 미지정 시 없음. */
  dueDate?: string;
  /** 생성 시각(epoch ms). 생성일순 정렬 기준. */
  createdAt: number;
  /** 업무·개인·쇼핑 중 하나. 미지정 허용. */
  category?: Category;
}

// "YYYY-MM-DD"를 그대로 파싱해 표시한다(Date 변환 시 타임존에 따라 날짜가 밀릴 수 있어 피함).
export function formatDueDate(dueDate: string): string {
  const [year, month, day] = dueDate.split("-").map(Number);
  return `${year}년 ${month}월 ${day}일`;
}

export const DEFAULT_PRIORITY: Priority = "medium";

export interface PriorityMeta {
  value: Priority;
  label: string;
  /** 목록 뱃지에 적용할 Tailwind 색상 클래스 */
  badgeClass: string;
}

// 우선순위 목록(높음 → 낮음 순). 선택 UI와 뱃지가 공유한다.
export const PRIORITIES: PriorityMeta[] = [
  {
    value: "high",
    label: "높음",
    badgeClass: "border-destructive/30 bg-destructive/10 text-destructive",
  },
  {
    value: "medium",
    label: "보통",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-500",
  },
  {
    value: "low",
    label: "낮음",
    badgeClass: "border-border bg-muted text-muted-foreground",
  },
];

export const PRIORITY_META: Record<Priority, PriorityMeta> = Object.fromEntries(
  PRIORITIES.map((meta) => [meta.value, meta])
) as Record<Priority, PriorityMeta>;

// 목록 표시 필터. URL/localStorage에 저장하지 않는 화면 표시용 상태.
export type TodoFilter = "all" | "active" | "completed";

export const TODO_FILTERS: { value: TodoFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행중" },
  { value: "completed", label: "완료" },
];

export type Category = "work" | "personal" | "shopping";

export interface CategoryMeta {
  value: Category;
  label: string;
  /** 목록 뱃지에 적용할 Tailwind 색상 클래스 */
  badgeClass: string;
}

// 카테고리 목록. 선택 UI와 뱃지, 필터가 공유한다.
export const CATEGORIES: CategoryMeta[] = [
  {
    value: "work",
    label: "업무",
    badgeClass: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    value: "personal",
    label: "개인",
    badgeClass:
      "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    value: "shopping",
    label: "쇼핑",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
];

export const CATEGORY_META: Record<Category, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((meta) => [meta.value, meta])
) as Record<Category, CategoryMeta>;

// 카테고리별 목록 필터. 화면 표시용 상태이며 저장하지 않는다.
export type CategoryFilter = "all" | Category;

export const CATEGORY_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "전체" },
  ...CATEGORIES.map(({ value, label }) => ({ value, label })),
];

// 목록 정렬 옵션. 필터와 마찬가지로 화면 표시용 상태이며 저장하지 않는다.
export type SortOption = "created" | "name" | "dueDate";

export const DEFAULT_SORT: SortOption = "created";

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "created", label: "생성일순" },
  { value: "name", label: "이름순" },
  { value: "dueDate", label: "마감일순" },
];
