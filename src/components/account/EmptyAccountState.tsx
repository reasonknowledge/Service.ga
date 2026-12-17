import { AlertCircleIcon } from "lucide-react"

export function EmptyAccountState({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-3 px-5 py-8 text-center"
    >
      <div className="flex size-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
        <AlertCircleIcon aria-hidden="true" className="size-6" />
      </div>
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        {message}
      </p>
    </div>
  )
}
