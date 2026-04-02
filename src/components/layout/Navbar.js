import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.navContainer}>
        <Link href="/" style={styles.brand}>
          LIGHT OF THE WORLD
        </Link>
        <div style={styles.links}>
          <Link href="/about" style={styles.link}>About Us</Link>
          <Link href="/ministries" style={styles.link}>Ministries</Link>
          <Link href="/events" style={styles.link}>Events</Link>
          <Link href="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '1.1rem' }}>
            Leader Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: 'var(--color-surface)',
    borderBottom: '1px solid var(--color-border)',
    padding: '16px 0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '24px'
  },
  brand: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '2rem',
    color: 'var(--color-primary-dark)',
    textDecoration: 'none',
    letterSpacing: '0.05em',
  },
  links: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  },
  link: {
    fontFamily: 'var(--font-body)',
    fontWeight: '500',
    color: 'var(--color-text-main)',
    textDecoration: 'none',
  }
};
