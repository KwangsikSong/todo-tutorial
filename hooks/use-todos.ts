"use client"

import { useCallback, useSyncExternalStore } from "react"

import type { Todo } from "@/lib/types"

const STORAGE_KEY = "todos"
const STORAGE_EVENT = "todos-storage-change"
const EMPTY_TODOS: Todo[] = []

// localStorage는 React 상태가 아닌 외부 시스템이므로,
// useEffect + setState 대신 useSyncExternalStore로 동기화한다.
// 서버 렌더링/하이드레이션 시에는 getServerSnapshot(빈 배열)만 사용되어
// 서버-클라이언트 초기 렌더가 항상 일치하고, 마운트 후 자동으로
// 실제 저장된 값으로 갱신된다.
let cachedRaw: string | null = null
let cachedTodos: Todo[] = EMPTY_TODOS

function readSnapshot(): Todo[] {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw === cachedRaw) return cachedTodos

  cachedRaw = raw
  try {
    cachedTodos = raw ? JSON.parse(raw) : EMPTY_TODOS
  } catch {
    // 저장된 값이 손상된 경우 빈 목록으로 대체한다.
    cachedTodos = EMPTY_TODOS
  }
  return cachedTodos
}

function writeSnapshot(todos: Todo[]) {
  cachedTodos = todos
  cachedRaw = JSON.stringify(todos)
  window.localStorage.setItem(STORAGE_KEY, cachedRaw)
  // 같은 탭의 구독자에게 변경을 알린다 (storage 이벤트는 다른 탭에서만 발생).
  window.dispatchEvent(new Event(STORAGE_EVENT))
}

function getServerSnapshot(): Todo[] {
  return EMPTY_TODOS
}

function subscribe(onChange: () => void) {
  window.addEventListener(STORAGE_EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(STORAGE_EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

export function useTodos() {
  const todos = useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot)

  const add = useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const todo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
    }
    writeSnapshot([todo, ...readSnapshot()])
  }, [])

  const toggle = useCallback((id: string) => {
    writeSnapshot(
      readSnapshot().map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, [])

  const remove = useCallback((id: string) => {
    writeSnapshot(readSnapshot().filter((todo) => todo.id !== id))
  }, [])

  const edit = useCallback((id: string, text: string) => {
    const trimmed = text.trim()
    const current = readSnapshot()

    if (!trimmed) {
      // 편집 결과가 빈 문자열이면 항목을 삭제한다.
      writeSnapshot(current.filter((todo) => todo.id !== id))
      return
    }
    writeSnapshot(
      current.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
    )
  }, [])

  return { todos, add, toggle, remove, edit }
}
