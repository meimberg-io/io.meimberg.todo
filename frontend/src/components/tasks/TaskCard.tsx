'use client'

import { Task } from '@/types'
import { Button } from '@/components/catalyst/button'
import { CheckIcon, ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'

interface TaskCardProps {
  task: Task
  onToggleComplete: (taskId: string) => void
  onEdit: (task: Task) => void
}

export function TaskCard({ task, onToggleComplete, onEdit }: TaskCardProps) {
  const getPriorityIcon = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return <ExclamationTriangleIcon className="size-4 text-red-500" />
      case 'medium':
        return <ClockIcon className="size-4 text-yellow-500" />
      case 'low':
        return <ClockIcon className="size-4 text-green-500" />
    }
  }

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 dark:text-red-400'
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400'
      case 'low':
        return 'text-green-600 dark:text-green-400'
    }
  }

  const formatDueDate = (date: Date) => {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    const taskDate = new Date(date)
    const isToday = taskDate.toDateString() === today.toDateString()
    const isTomorrow = taskDate.toDateString() === tomorrow.toDateString()
    const isOverdue = taskDate < today && !isToday
    
    if (isOverdue) {
      return { text: 'Overdue', className: 'text-red-600 dark:text-red-400 font-medium' }
    } else if (isToday) {
      return { text: 'Today', className: 'text-blue-600 dark:text-blue-400 font-medium' }
    } else if (isTomorrow) {
      return { text: 'Tomorrow', className: 'text-orange-600 dark:text-orange-400 font-medium' }
    } else {
      return { 
        text: taskDate.toLocaleDateString(), 
        className: 'text-zinc-500 dark:text-zinc-400' 
      }
    }
  }

  const dueDateInfo = task.dueDate ? formatDueDate(task.dueDate) : null

  return (
    <div className={clsx(
      'group rounded-lg border border-zinc-950/10 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-white/10 dark:bg-zinc-900',
      task.completed && 'opacity-60'
    )}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={clsx(
            'mt-0.5 flex size-5 items-center justify-center rounded border-2 transition-colors',
            task.completed
              ? 'border-green-500 bg-green-500 text-white'
              : 'border-zinc-300 hover:border-green-500 dark:border-zinc-600'
          )}
        >
          {task.completed && <CheckIcon className="size-3" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className={clsx(
                'text-sm font-medium text-zinc-950 dark:text-white',
                task.completed && 'line-through'
              )}>
                {task.title}
              </h3>
              {task.description && (
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {task.description}
                </p>
              )}
            </div>

            {/* Priority Icon */}
            <div className="flex items-center gap-1">
              {getPriorityIcon(task.priority)}
            </div>
          </div>

          {/* Meta Information */}
          <div className="mt-3 flex items-center gap-4 text-xs">
            {/* Priority */}
            <span className={clsx('flex items-center gap-1', getPriorityColor(task.priority))}>
              {getPriorityIcon(task.priority)}
              {task.priority}
            </span>

            {/* Due Date */}
            {dueDateInfo && (
              <span className={dueDateInfo.className}>
                {dueDateInfo.text}
              </span>
            )}

            {/* Project */}
            {task.projectId && (
              <span className="text-zinc-500 dark:text-zinc-400">
                Project: {task.projectId}
              </span>
            )}
          </div>

          {/* Labels */}
          {task.labelIds.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {task.labelIds.map((labelId) => (
                <span
                  key={labelId}
                  className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200"
                >
                  {labelId}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            plain
            onClick={() => onEdit(task)}
            className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Edit
          </Button>
        </div>
      </div>
    </div>
  )
}
