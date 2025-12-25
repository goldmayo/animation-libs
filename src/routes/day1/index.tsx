import { createFileRoute } from '@tanstack/react-router'
import styles from './style.module.scss'

// 경로: /day01/
export const Route = createFileRoute('/day1/')({
  component: Day01,
})

function Day01() {
  return (
    <div className={styles.container}>
      <h2>Day 01: Transition & Transform</h2>
      <div className={styles.box}>Hover Me!</div>
    </div>
  )
}