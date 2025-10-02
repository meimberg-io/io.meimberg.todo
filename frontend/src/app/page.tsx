'use client'

import { useState } from 'react'
import {
  HomeIcon,
  CalendarIcon,
  FlagIcon,
  MagnifyingGlassIcon,
  InboxIcon,
  Cog6ToothIcon,
  UserIcon,
  PlusIcon,
} from '@heroicons/react/20/solid'
import { Navbar, NavbarItem, NavbarSection, NavbarSpacer } from '@/components/catalyst/navbar'
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarHeader,
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSpacer,
} from '@/components/catalyst/sidebar'
import { SidebarLayout } from '@/components/catalyst/sidebar-layout'
import { Button } from '@/components/catalyst/button'
import { TaskList } from '@/components/tasks/TaskList'
import { AddTaskForm } from '@/components/tasks/AddTaskForm'
import { Task, Project, Label } from '@/types'
import { mockTasks, mockProjects, mockLabels } from '@/lib/mock-data'

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [projects] = useState<Project[]>(mockProjects)
  const [labels] = useState<Label[]>(mockLabels)
  const [showAddForm, setShowAddForm] = useState(false)
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming' | 'completed'>('all')

  // Filter tasks based on current filter
  const getFilteredTasks = () => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    switch (filter) {
      case 'today':
        return tasks.filter(task => 
          task.dueDate && 
          new Date(task.dueDate).toDateString() === today.toDateString()
        )
      case 'upcoming':
        return tasks.filter(task => 
          task.dueDate && 
          new Date(task.dueDate) > today &&
          !task.completed
        )
      case 'completed':
        return tasks.filter(task => task.completed)
      default:
        return tasks.filter(task => !task.completed)
    }
  }

  const handleToggleComplete = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed, updatedAt: new Date() }
        : task
    ))
  }

  const handleAddTask = (newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setTasks(prev => [task, ...prev])
    setShowAddForm(false)
  }

  const handleEditTask = (task: Task) => {
    // For now, just log the task - you can implement edit functionality later
    console.log('Edit task:', task)
  }

  const filteredTasks = getFilteredTasks()

  return (
    <SidebarLayout
      navbar={
        <Navbar>
          <NavbarSpacer />
          <NavbarSection>
            <NavbarItem href="/search" aria-label="Search">
              <MagnifyingGlassIcon className="size-5" />
            </NavbarItem>
            <NavbarItem href="/inbox" aria-label="Inbox">
              <InboxIcon className="size-5" />
            </NavbarItem>
            <NavbarItem href="/profile" aria-label="Profile">
              <UserIcon className="size-5" />
            </NavbarItem>
          </NavbarSection>
        </Navbar>
      }
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <SidebarSection>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <h1 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  TodoApp
                </h1>
              </div>
            </SidebarSection>
          </SidebarHeader>
          <SidebarBody>
            <SidebarSection>
              <SidebarItem 
                href="/" 
                current={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                <HomeIcon className="size-5" />
                <SidebarLabel>All Tasks</SidebarLabel>
              </SidebarItem>
              <SidebarItem 
                href="/today" 
                current={filter === 'today'}
                onClick={() => setFilter('today')}
              >
                <CalendarIcon className="size-5" />
                <SidebarLabel>Today</SidebarLabel>
              </SidebarItem>
              <SidebarItem 
                href="/upcoming" 
                current={filter === 'upcoming'}
                onClick={() => setFilter('upcoming')}
              >
                <CalendarIcon className="size-5" />
                <SidebarLabel>Upcoming</SidebarLabel>
              </SidebarItem>
              <SidebarItem 
                href="/completed" 
                current={filter === 'completed'}
                onClick={() => setFilter('completed')}
              >
                <FlagIcon className="size-5" />
                <SidebarLabel>Completed</SidebarLabel>
              </SidebarItem>
            </SidebarSection>
            <SidebarSection>
              <SidebarHeading>Projects</SidebarHeading>
              {projects.map((project) => (
                <SidebarItem key={project.id} href={`/projects/${project.id}`}>
                  <div className={`w-3 h-3 rounded-full ${project.color}`} data-slot="icon" />
                  <SidebarLabel>{project.name}</SidebarLabel>
                </SidebarItem>
              ))}
            </SidebarSection>
            <SidebarSpacer />
            <SidebarSection>
              <SidebarItem href="/settings">
                <Cog6ToothIcon className="size-5" />
                <SidebarLabel>Settings</SidebarLabel>
              </SidebarItem>
            </SidebarSection>
          </SidebarBody>
          <SidebarFooter>
            <SidebarSection>
              <div className="flex items-center gap-3 p-2">
                <div className="w-8 h-8 bg-zinc-200 dark:bg-zinc-700 rounded-full flex items-center justify-center">
                  <UserIcon className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-zinc-950 dark:text-white truncate">
                    John Doe
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    john@example.com
                  </div>
                </div>
              </div>
            </SidebarSection>
          </SidebarFooter>
        </Sidebar>
      }
    >
      {/* Main content */}
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-950 dark:text-white">
              {filter === 'all' && 'All Tasks'}
              {filter === 'today' && 'Today'}
              {filter === 'upcoming' && 'Upcoming'}
              {filter === 'completed' && 'Completed'}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">
              {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Button 
            color="blue" 
            onClick={() => setShowAddForm(true)}
          >
            <PlusIcon className="size-4" data-slot="icon" />
            Add Task
          </Button>
        </div>

        {/* Add Task Form */}
        {showAddForm && (
          <AddTaskForm
            projects={projects}
            labels={labels}
            onSubmit={handleAddTask}
            onCancel={() => setShowAddForm(false)}
          />
        )}

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEditTask}
          emptyMessage={
            filter === 'today' ? 'No tasks due today' :
            filter === 'upcoming' ? 'No upcoming tasks' :
            filter === 'completed' ? 'No completed tasks' :
            'No tasks found'
          }
        />
      </div>
    </SidebarLayout>
  )
}