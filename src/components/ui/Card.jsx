import styles from './Card.module.css'
import { cx } from './cx'

export function Card({ className, padding = 'md', ...props }) {
  return <div className={cx(styles.card, styles[`pad-${padding}`], className)} {...props} />
}

export function CardHeader({ className, title, description, action, children, ...props }) {
  return (
    <div className={cx(styles.header, className)} {...props}>
      {(title || description || children) && (
        <div className={styles.headerContent}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {description && <p className={styles.description}>{description}</p>}
          {children}
        </div>
      )}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  )
}

export function CardBody({ className, ...props }) {
  return <div className={cx(styles.body, className)} {...props} />
}

export function CardFooter({ className, ...props }) {
  return <div className={cx(styles.footer, className)} {...props} />
}
