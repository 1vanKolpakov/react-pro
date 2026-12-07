import type { Task } from 'entities/task'

export const mockTasks: Task[] = [
  { id: '1', title: 'Изучить FSD', completed: true },
  { id: '2', title: 'Создать компонент TaskCard', completed: true },
  { id: '3', title: 'Добавить тип Task', completed: true },
  { id: '4', title: 'Настроить абсолютные импорты', completed: false },
  { id: '5', title: 'Создать список задач', completed: false },
  { id: '6', title: 'Добавить фильтрацию задач', completed: false },
  { id: '7', title: 'Реализовать удаление задачи', completed: false },
  { id: '8', title: 'Добавить создание задачи', completed: false },
  { id: '9', title: 'Проверить адаптивность интерфейса', completed: false },
  { id: '10', title: 'Подготовить проект к сборке', completed: false },
]
