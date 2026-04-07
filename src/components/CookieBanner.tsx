import { useEffect, useState } from 'react'
import type { SiteCopy } from '../types'
import styles from './CookieBanner.module.css'

const STORAGE_KEY = 'daft-cookie-consent'

function CookieBanner({ copy }: { copy: SiteCopy }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      setVisible(true)
    }
  }, [])

  const setConsent = (value: 'accepted' | 'declined') => {
    localStorage.setItem(STORAGE_KEY, value)
    setVisible(false)
  }

  if (!visible) {
    return null
  }

  return (
    <aside className={styles.banner} aria-live="polite">
      <p className={styles.title}>{copy.cookie.title}</p>
      <p>{copy.cookie.text}</p>
      <div className={styles.actions}>
        <button type="button" onClick={() => setConsent('declined')}>
          {copy.cookie.decline}
        </button>
        <button type="button" className={styles.primary} onClick={() => setConsent('accepted')}>
          {copy.cookie.accept}
        </button>
      </div>
    </aside>
  )
}

export default CookieBanner
