import { Fragment } from 'react'
import styles from './DevPartners.module.css'

export default function DevPartners({ items = [] }) {
  return (
    <div className={styles.wrap}>
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <span className={styles.arrow} aria-hidden="true">→</span>}
          <div className={styles.card}>
            {item.icon ? (
              <img className={styles.icon} src={item.icon} alt={item.name} />
            ) : (
              <span className={styles.fallback}>{item.name?.[0]}</span>
            )}
            <div className={styles.text}>
              <div className={styles.version}>{item.version}</div>
              <div className={styles.name}>{item.name}</div>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  )
}