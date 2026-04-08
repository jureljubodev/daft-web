export type Locale = 'en' | 'de' | 'hr'

export type PolicyKey = 'terms' | 'privacy' | 'cookies'

export interface PolicyCopy {
  title: string
  summary: string
  points: string[]
  fullText?: string
}

export interface SiteCopy {
  languageLabel: string
  slogan: string
  brandTagline: string
  nav: {
    home: string
    services: string
    contact: string
  }
  hero: {
    badge: string
    title: string
    tagline: string
    slogan: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
  }
  services: {
    heading: string
    intro: string
    items: Array<{
      icon: string
      title: string
      text: string
    }>
  }
  contact: {
    heading: string
    intro: string
    formName: string
    formNamePlaceholder: string
    formEmail: string
    formEmailPlaceholder: string
    formPhone: string
    formPhonePlaceholder: string
    formMessage: string
    formMessagePlaceholder: string
    formSubmit: string
    successMessage: string
    phoneLabel: string
    emailLabel: string
    addressLabel: string
    action: string
  }
  footer: {
    rights: string
    policyLabels: Record<PolicyKey, string>
  }
  cookie: {
    title: string
    text: string
    accept: string
    decline: string
  }
  notFound: {
    heading: string
    text: string
    action: string
  }
  policies: Record<PolicyKey, PolicyCopy>
}
