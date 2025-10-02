'use client'

import { useState } from 'react'
import { Task, Project, Label } from '@/types'
import { Button } from '@/components/catalyst/button'
import { Input } from '@/components/catalyst/input'
import { Select } from '@/components/catalyst/select'
import { Fieldset, Field, FieldGroup, Label } from '@/components/catalyst/fieldset'
import { PlusIcon } from '@heroicons/react/20/solid'

interface AddTaskFormProps {
  projects: Project[]
  labels: Label[]
  onSubmit: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

export function AddTaskForm({ projects, labels, onSubmit, onCancel }: AddTaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Task['priority']>('medium')
  const [projectId, setProjectId] = useState('')
  const [labelIds, setLabelIds] = useState<string[]>([])
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim()) return

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      completed: false,
      priority,
      projectId: projectId || undefined,
      labelIds,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    })

    // Reset form
    setTitle('')
    setDescription('')
    setPriority('medium')
    setProjectId('')
    setLabelIds([])
    setDueDate('')
  }

  const handleLabelChange = (labelId: string) => {
    setLabelIds(prev => 
      prev.includes(labelId) 
        ? prev.filter(id => id !== labelId)
        : [...prev, labelId]
    )
  }

  return (
    <div className="rounded-lg border border-zinc-950/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Add New Task
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Fieldset>
          <Field>
            <Label>Task Title *</Label>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              required
            />
          </Field>

          <Field>
            <Label>Description</Label>
            <Input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description..."
            />
          </Field>

          <FieldGroup>
            <Field>
              <Label>Priority</Label>
              <Select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task['priority'])}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Select>
            </Field>

            <Field>
              <Label>Due Date</Label>
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </Field>
          </FieldGroup>

          <Field>
            <Label>Project</Label>
            <Select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
            >
              <option value="">No Project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </Select>
          </Field>

          {labels.length > 0 && (
            <Field>
              <Label>Labels</Label>
              <div className="space-y-2">
                {labels.map((label) => (
                  <label key={label.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={labelIds.includes(label.id)}
                      onChange={() => handleLabelChange(label.id)}
                      className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">
                      {label.name}
                    </span>
                  </label>
                ))}
              </div>
            </Field>
          )}
        </Fieldset>

        <div className="flex items-center gap-3 pt-4">
          <Button type="submit" color="blue">
            <PlusIcon className="size-4" data-slot="icon" />
            Add Task
          </Button>
          <Button type="button" plain onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
