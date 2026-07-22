import { TodoList } from "@/components/todo-list"
import { SparklesText } from "@/components/ui/sparkles-text"

export default function Page() {
  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div>
          <div className="relative inline-block">
            <h1 className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              Todo
            </h1>
            <div className="absolute inset-0" aria-hidden="true">
              <SparklesText
                sparklesCount={6}
                colors={{ first: "#6366f1", second: "#ec4899" }}
                className="text-3xl tracking-tight text-transparent"
              >
                Todo
              </SparklesText>
            </div>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            (Press <kbd>d</kbd> to toggle dark mode)
          </p>
        </div>
        <TodoList />
      </div>
    </div>
  )
}
