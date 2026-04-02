import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.footerContainer}>
        <div style={styles.brandSection}>
          <h2 style={styles.brandTitle}>LIGHT OF THE WORLD</h2>
          <p style={styles.brandDesc}>
            A Catholic Youth Ministry dedicated to leading teens closer to Christ.
          </p>
        </div>
        <div style={styles.linksSection}>
          <h4 style={styles.linkHeader}>Quick Links</h4>
          <Link href="/about" style={styles.link}>About Us</Link>
          <Link href="/ministries" style={styles.link}>Ministries</Link>
          <Link href="/contact" style={styles.link}>Contact</Link>
        </div>
        <div style={styles.linksSection}>
          <h4 style={styles.linkHeader}>Portals</h4>
          <Link href="/login" style={styles.link}>Leader Console</Link>
          <Link href="/parents" style={styles.link}>Parent Hub</Link>
        </div>
      </div>
      <div style={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} Light of the World Youth Ministry. All rights reserved.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#fff',
    borderTop: '1px solid var(--color-border)',
    paddingTop: '48px',
    marginTop: 'auto',
  },
  footerContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '48px',
    marginBottom: '48px',
  },
  brandSection: {
    flex: '2 1 300px',
  },
  brandTitle: {
    fontSize: '2rem',
    color: 'var(--color-primary-dark)',
  },
  brandDesc: {
    color: 'var(--color-text-muted)',
    maxWidth: '300px',
  },
  linksSection: {
    flex: '1 1 150px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  linkHeader: {
    fontSize: '1.25rem',
    marginBottom: '8px',
  },
  link: {
    color: 'var(--color-text-muted)',
    textDecoration: 'none',
    fontFamily: 'var(--font-body)',
  },
  bottomBar: {
    backgroundColor: 'var(--color-bg)',
    padding: '24px',
    textAlign: 'center',
    color: 'var(--color-text-muted)',
    fontSize: '0.875rem',
    borderTop: '1px solid var(--color-border)',
  }
};
