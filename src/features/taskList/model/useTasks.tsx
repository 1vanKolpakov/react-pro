import { useState } from 'react'
import type { Task } from 'entities/task'

export type Filter = 'all' | 'completed' | 'incomplete'

export function useTasks(initial: Task[]) {
  const [tasks, setTasks] = useState(initial)
  const [filter, setFilter] = useState<Filter>('all')

  const removeTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const completeTasks = tasks.filter((task) => task.completed)

  const incompleteTasks = tasks.filter((task) => !task.completed)

  let filteredTasks = tasks

  if (filter === 'completed') {
    filteredTasks = completeTasks
  } else if (filter === 'incomplete') {
    filteredTasks = incompleteTasks
  }

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
  }
}
