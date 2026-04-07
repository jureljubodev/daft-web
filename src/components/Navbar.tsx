import { Link } from 'react-router-dom'
import { useState } from 'react'
import logo from '../assets/vite.svg'
import type { Locale, SiteCopy } from '../types'
import { localeLabels } from '../content/siteContent'
import styles from './Navbar.module.css'

interface NavbarProps {
  locale: Locale
  copy: SiteCopy
  onLocaleChange: (locale: Locale) => void
}

function Navbar({ locale, copy, onLocaleChange }: NavbarProps) {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          <img src={logo} alt="DAFT logo" width={34} height={34} />
          <div>
            <strong>DAFT</strong>
            <span>{copy.brandTagline}</span>
          </div>
        </Link>

        <button
          className={styles.hamburger}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`${styles.menu} ${open ? styles.open : ''}`}>
          <Link to="/" onClick={closeMenu}>
            {copy.nav.home}
          </Link>
          <a href="/#services" onClick={closeMenu}>
            {copy.nav.services}
          </a>
          <a href="/#contact" onClick={closeMenu}>
            {copy.nav.contact}
          </a>

          <label className={styles.localeLabel}>
            {copy.languageLabel}
            <select
              value={locale}
              onChange={(event) => onLocaleChange(event.target.value as Locale)}
            >
              {Object.entries(localeLabels).map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
