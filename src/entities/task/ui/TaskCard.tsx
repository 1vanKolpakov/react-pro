import type { Task } from '../model/types'
import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
  onDelete: (id: string) => void
}

export const TaskCard = ({ task, onDelete }: TaskCardProps) => {
  return (
    <div className={`${styles.card} ${task.completed ? styles.completed : styles.incomplete}`}>
      <div>
        <p>{task.title}</p>
        <span>{task.completed ? 'Завершено' : 'В процессе'}</span>
      </div>
      <button type="button" onClick={() => onDelete(task.id)}>
        Удалить
      </button>
    </div>
  )
}
