import styles from './LinkCard.module.css'

export default function LinkCard({
  href,
  title,
  description,
  icon,
  emoji,
  external = true
}) {
  const linkProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a className={styles.card} href={href} {...linkProps}>
      {(icon || emoji) && (
        <span className={styles.iconBox}>
          {icon ? (
            <img className={styles.icon} src={icon} alt="" />
          ) : (
            <span className={styles.emoji}>{emoji}</span>
          )}
        </span>
      )}

      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.desc}>{description}</span>}
      </span>

      <svg
        className={styles.arrow}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  )
}