export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate?: Date
  projectId?: string
  labelIds: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  name: string
  color: string
  taskCount: number
  createdAt: Date
}

export interface Label {
  id: string
  name: string
  color: string
  taskCount: number
}

export interface Filter {
  projectId?: string
  labelId?: string
  priority?: 'low' | 'medium' | 'high'
  completed?: boolean
}
