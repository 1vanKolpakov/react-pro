import { mockTasks, TaskList, useTasks } from 'features/taskList'
import { FilterButton } from 'shared/FilterButton'
import styles from './TaskWidget.module.css'

export const TaskWidget = () => {
  const { tasks, setFilter, filter, removeTask } = useTasks(mockTasks)
  return (
    <div>
      <div className={styles.filters}>
        <FilterButton title="Все" onClick={() => setFilter('all')} active={filter === 'all'} />
        <FilterButton
          title="Законченные"
          onClick={() => setFilter('completed')}
          active={filter === 'completed'}
        />
        <FilterButton
          title="Незаконченные"
          onClick={() => setFilter('incomplete')}
          active={filter === 'incomplete'}
        />
      </div>
      <TaskList tasks={tasks} onDelete={removeTask} />
    </div>
  )
}
