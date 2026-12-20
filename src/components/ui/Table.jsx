import styles from './Table.module.css'
import { cx } from './cx'

export function Table({ className, children }) {
  return (
    <div className={cx(styles.wrap, className)}>
      <table className={styles.table}>{children}</table>
    </div>
  )
}

export function TableHead(props) {
  return <thead className={styles.thead} {...props} />
}

export function TableBody(props) {
  return <tbody className={styles.tbody} {...props} />
}

export function TableRow({ className, ...props }) {
  return <tr className={cx(styles.row, className)} {...props} />
}

export function TableHeaderCell({ className, ...props }) {
  return <th className={cx(styles.th, className)} {...props} />
}

export function TableCell({ className, ...props }) {
  return <td className={cx(styles.td, className)} {...props} />
}
