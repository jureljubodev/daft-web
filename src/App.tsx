import { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import PolicyModal from './components/PolicyModal'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { defaultLocale, siteContent } from './content/siteContent'
import type { Locale, PolicyKey } from './types'
import styles from './App.module.css'

function App() {
  const [locale, setLocale] = useState<Locale>(defaultLocale)
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null)
  const location = useLocation()
  const copy = siteContent[locale]

  return (
    <div className={styles.app}>
      <Navbar locale={locale} copy={copy} onLocaleChange={setLocale} />

      <div key={location.pathname} className={styles.routeStage}>
        <Routes>
          <Route path="/" element={<HomePage copy={copy} locale={locale} />} />
          <Route path="*" element={<NotFoundPage copy={copy} />} />
        </Routes>
      </div>

      <Footer copy={copy} onOpenPolicy={setActivePolicy} />
      <CookieBanner copy={copy} />
      <PolicyModal copy={copy} activePolicy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  )
}

export default App
