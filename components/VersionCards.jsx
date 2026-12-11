import styles from './VersionCards.module.css'

export default function VersionCards({ items = [] }) {
  return (
    <div className={styles.grid}>
      {items.map((item, i) => (
        <div
          key={i}
          className={`${styles.card} ${item.theme === 'light' ? styles.light : styles.dark}`}
        >
          <div className={styles.appFrame}>
            {item.appIcon && (
              <img
                className={styles.appIcon}
                src={item.appIcon}
                alt={item.appName ?? '앱 아이콘'}
              />
            )}
          </div>

          <div className={styles.label}>버전</div>
          <div className={styles.version}>{item.version}</div>

          <div className={styles.divider} />

          <div className={styles.label}>함께한 AI</div>
          <div className={styles.partner}>
            {item.partnerSymbol && (
              <img className={styles.partnerSymbol} src={item.partnerSymbol} alt="" />
            )}
            {item.partnerText ? (
              <img className={styles.partnerText} src={item.partnerText} alt={item.partnerName} />
            ) : (
              <span className={styles.partnerName}>{item.partnerName}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}