import { Link } from 'react-router-dom'
import type { SiteCopy } from '../types'
import styles from './NotFoundPage.module.css'

function NotFoundPage({ copy }: { copy: SiteCopy }) {
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>404</p>
      <h1>{copy.notFound.heading}</h1>
      <p>{copy.notFound.text}</p>
      <Link to="/">{copy.notFound.action}</Link>
    </main>
  )
}

export default NotFoundPage
