import { useEffect, useState } from 'react'

const STORAGE_KEY = 'taskflow-tasks'

function loadTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)

    if (!storedTasks) {
      return []
    }

    const parsedTasks = JSON.parse(storedTasks)

    return Array.isArray(parsedTasks) ? parsedTasks : []
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask({ title, description, category }) {
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTasks((previousTasks) => [
      newTask,
      ...previousTasks,
    ])

    return newTask
  }

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    )
  }

  function getTaskById(id) {
    return tasks.find((task) => task.id === id)
  }

  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length

  const pendingTasks = totalTasks - completedTasks

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100)

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    getTaskById,
    stats: {
      total: totalTasks,
      completed: completedTasks,
      pending: pendingTasks,
      progress,
    },
  }
}