import type { PolicyKey, SiteCopy } from '../types'
import styles from './PolicyModal.module.css'

interface PolicyModalProps {
  copy: SiteCopy
  activePolicy: PolicyKey | null
  onClose: () => void
}

function PolicyModal({ copy, activePolicy, onClose }: PolicyModalProps) {
  if (!activePolicy) {
    return null
  }

  const policy = copy.policies[activePolicy]

  return (
    <>
      <div className={styles.overlay} role="presentation" onClick={onClose} />
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-label={policy.title}>
        <div className={styles.header}>
          <h3>{policy.title}</h3>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className={styles.content}>
          <p className={styles.summary}>{policy.summary}</p>
          <ul className={styles.points}>
            {policy.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {policy.fullText && <p className={styles.fullText}>{policy.fullText}</p>}
        </div>
      </div>
    </>
  )
}

export default PolicyModal
