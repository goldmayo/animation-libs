import { Link, Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import styles from './__root.module.scss';

export const Route = createRootRoute({
  component: () => (
    <div className={styles.layout}>
      <nav className={styles.sidebar}>
        <div className={styles.logo}>애니메이션 효과 학습</div>
        <ul className={styles.menu}>
          <li>
            <Link to="/" className={styles.link} activeProps={{ className: styles.active }}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/day01" className={styles.link} activeProps={{ className: styles.active }}>
              Day 01
            </Link>
          </li>
        </ul>
      </nav>
      <main className={styles.content}>
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </div>
  )
})