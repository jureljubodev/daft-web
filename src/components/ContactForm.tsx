import { useState } from 'react'
import type { Locale, SiteCopy } from '../types'
import styles from './ContactForm.module.css'

interface ContactFormProps {
  copy: SiteCopy
  locale: Locale
}

const redirectPathByLocale: Record<Locale, string> = {
  hr: '/thank-you',
  en: '/thank-you-en',
  de: '/thank-you-de',
}

function ContactForm({ copy, locale }: ContactFormProps) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          ...Object.fromEntries(formData),
        }).toString(),
      })

      if (response.ok) {
        const redirectPath = redirectPathByLocale[locale]
        setSuccess(true)
        e.currentTarget.reset()
        window.location.assign(redirectPath)
        return
      } else {
        setError('Failed to send message. Please try again.')
      }
    } catch (err) {
      setError('An error occurred. Please try again later.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      name="contact"
      method="POST"
      action={redirectPathByLocale[locale]}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="redirect" value={redirectPathByLocale[locale]} />
      <input type="hidden" name="bot-field" />

      <div className={styles.field}>
        <label htmlFor="name">{copy.contact.formName}</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder={copy.contact.formNamePlaceholder}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">{copy.contact.formEmail}</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder={copy.contact.formEmailPlaceholder}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="phone">{copy.contact.formPhone}</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder={copy.contact.formPhonePlaceholder}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">{copy.contact.formMessage}</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder={copy.contact.formMessagePlaceholder}
        />
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>{copy.contact.successMessage}</div>}

      <button type="submit" disabled={loading} className={styles.submit}>
        {loading ? 'Sending...' : copy.contact.formSubmit}
      </button>
    </form>
  )
}

export default ContactForm
