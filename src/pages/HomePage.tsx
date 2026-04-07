import logo from '../assets/vite.svg'
import type { SiteCopy } from '../types'
import ContactForm from '../components/ContactForm'
import ContactInfoCard from '../components/ContactInfoCard'
import styles from './HomePage.module.css'

function HomePage({ copy }: { copy: SiteCopy }) {
  return (
    <main>
      <section className={styles.hero} id="home">
        <div className={styles.heroText}>
          <p className={styles.badge}>{copy.hero.badge}</p>
          <h1>{copy.hero.slogan}</h1>
          <p>{copy.hero.subtitle}</p>
          <div className={styles.heroActions}>
            <a href="#contact" className={styles.primaryAction}>
              {copy.hero.ctaPrimary}
            </a>
            <a href="#services" className={styles.secondaryAction}>
              {copy.hero.ctaSecondary}
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img src={logo} alt="DAFT brand mark" width={96} height={96} />
          <h2>{copy.hero.title}</h2>
          <p>{copy.hero.tagline}</p>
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
              value="+385 01 234 567"
            />
            <ContactInfoCard
              label={copy.contact.emailLabel}
              value="hello@daft-ac.com"
            />
            <ContactInfoCard
              label={copy.contact.addressLabel}
              value="Zagreb & Surroundings"
              copyable={false}
            />
          </div>

          <ContactForm copy={copy} />
        </div>
      </section>
    </main>
  )
}

export default HomePage
