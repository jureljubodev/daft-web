import type { PolicyKey, SiteCopy } from '../types'
import styles from './Footer.module.css'

interface FooterProps {
  copy: SiteCopy
  onOpenPolicy: (key: PolicyKey) => void
}

function Footer({ copy, onOpenPolicy }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>© {year} DAFT AC Service. {copy.footer.rights}</p>
        <div className={styles.links}>
          <button type="button" onClick={() => onOpenPolicy('terms')}>
            {copy.footer.policyLabels.terms}
          </button>
          <button type="button" onClick={() => onOpenPolicy('privacy')}>
            {copy.footer.policyLabels.privacy}
          </button>
          <button type="button" onClick={() => onOpenPolicy('cookies')}>
            {copy.footer.policyLabels.cookies}
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
