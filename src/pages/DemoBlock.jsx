import styles from './DemoBlock.module.css'

export function DemoPage({ title, description, children }) {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <div className={styles.sections}>{children}</div>
    </div>
  )
}

export function DemoSection({ title, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  )
}

export function DemoRow({ children }) {
  return <div className={styles.row}>{children}</div>
}

export function DemoStack({ children }) {
  return <div className={styles.stack}>{children}</div>
}

export function DemoGrid({ children }) {
  return <div className={styles.grid}>{children}</div>
}
