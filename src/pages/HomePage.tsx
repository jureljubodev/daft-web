import heroScene from '../assets/achero.webp'
import type { Locale, SiteCopy } from '../types'
import ContactForm from '../components/ContactForm'
import ContactInfoCard from '../components/ContactInfoCard'
import styles from './HomePage.module.css'

function HomePage({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  return (
    <main>
      <section className={styles.hero} id="home">
        <div className={styles.heroMedia}>
          <img src={heroScene} alt="Air conditioning service" className={styles.heroImage} />
          <div className={styles.heroShade} aria-hidden="true" />
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1>{copy.hero.slogan}</h1>
            <div className={styles.heroActions}>
              <a href="#contact" className={styles.primaryAction}>
                {copy.hero.ctaPrimary}
              </a>
              <a href="#services" className={styles.secondaryAction}>
                {copy.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.services} id="services">
        <h2>{copy.services.heading}</h2>
        <p>{copy.services.intro}</p>
        <div className={styles.serviceGrid}>
          {copy.services.items.map((service, index) => (
            <article key={service.title} className={styles.serviceCard} style={{ animationDelay: `${index * 120}ms` }}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <h2>{copy.contact.heading}</h2>
        <p>{copy.contact.intro}</p>
        
        <div className={styles.contactLayout}>
          <div className={styles.contactInfo}>
            <ContactInfoCard
              label={copy.contact.phoneLabel}
              value="+387 63 323 321"
            />
            <ContactInfoCard
              label={copy.contact.emailLabel}
              value="hello@dapt-ac.com"
            />
            <ContactInfoCard
              label={copy.contact.addressLabel}
              value="Vidovo Polje 23, Stolac 88360"
              copyable={false}
            />
          </div>

          <ContactForm copy={copy} locale={locale} />
        </div>
      </section>
    </main>
  )
}

export default HomePage
