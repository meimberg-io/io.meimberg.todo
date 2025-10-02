'use client'

import { Task } from '@/types'
import { TaskCard } from './TaskCard'
import { clsx } from 'clsx'

interface TaskListProps {
  tasks: Task[]
  onToggleComplete: (taskId: string) => void
  onEdit: (task: Task) => void
  title?: string
  emptyMessage?: string
}

export function TaskList({ 
  tasks, 
  onToggleComplete, 
  onEdit, 
  title,
  emptyMessage = "No tasks found"
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-zinc-400 dark:text-zinc-500">
          <svg
            className="mx-auto h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {emptyMessage}
        </h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Get started by creating a new task.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {title && (
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </h2>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </span>
        </div>
      )}
      
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  )
}
