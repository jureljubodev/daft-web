import { useState } from 'react'
import { copyToClipboard } from '../utils/clipboard'
import styles from './ContactInfoCard.module.css'

interface ContactInfoCardProps {
  label: string
  value: string
  copyable?: boolean
}

function ContactInfoCard({ label, value, copyable = true }: ContactInfoCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const success = await copyToClipboard(value)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <div className={styles.valueRow}>
        <p className={styles.value}>{value}</p>
        {copyable && (
          <button
            type="button"
            className={styles.copyBtn}
            onClick={handleCopy}
            title="Copy to clipboard"
            aria-label={`Copy ${label}`}
          >
            {copied ? '✓' : '📋'}
          </button>
        )}
      </div>
    </div>
  )
}

export default ContactInfoCard
