import styles from './FilterButton.module.css'

interface FilterButtonProps {
  title: string
  onClick: () => void
  active?: boolean
}

export const FilterButton = ({ title, onClick, active = false }: FilterButtonProps) => {
  return (
    <button
      type="button"
      className={`${styles.button} ${active ? styles.active : ''}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {title}
    </button>
  )
}
