import styles from './Loader.module.scss';

interface LoaderProps {
  text?: string;
  className?: string;
}

function Loader({
  text = 'Loading...',
  className = '',
}: LoaderProps) {
  return (
    <div
      className={[styles.loader, className]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-live="polite"
    >
      <div className={styles.spinner} />

      <span className={styles.text}>
        {text}
      </span>
    </div>
  );
}

export default Loader;