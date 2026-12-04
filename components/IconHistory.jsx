import styles from './IconHistory.module.css'

export default function IconHistory({ items = [] }) {
  return (
    <div className={styles.list}>
      {items.map((item, i) => (
        <div key={i} className={styles.item}>
          <div className={styles.frame}>
            <img className={styles.icon} src={item.icon} alt={`${item.version} 아이콘`} />
          </div>
          <div className={styles.version}>{item.version}</div>
          {item.date && <div className={styles.date}>{item.date}</div>}
          {item.note && <div className={styles.note}>{item.note}</div>}
        </div>
      ))}
    </div>
  )
}