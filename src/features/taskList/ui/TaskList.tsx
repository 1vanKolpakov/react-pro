import { TaskCard, type Task } from 'entities/task'
import styles from './TaskList.module.css'

interface TaskListProps {
  tasks: Task[]
  onDelete: (id: string) => void
}

export const TaskList = ({ tasks, onDelete }: TaskListProps) => {
  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <div key={task.id}>
          <TaskCard task={task} onDelete={onDelete} />
        </div>
      ))}
    </div>
  )
}
