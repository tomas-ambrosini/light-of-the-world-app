import Link from 'next/link';

export default function DashboardLayout({ children }) {
  return (
    <div style={styles.dashboardWrapper}>
      <aside style={styles.sidebar}>
        <div style={styles.sidebarBrand}>
          <h2>LEADER CONSOLE</h2>
        </div>
        <nav style={styles.sidebarNav}>
          <Link href="/dashboard" style={styles.navLink}>My Hub</Link>
          <Link href="/dashboard/care" style={styles.navLink}>Care Notes</Link>
          <Link href="/dashboard/resources" style={styles.navLink}>Resources</Link>
          
          <div style={styles.adminSection}>
            <p style={styles.adminSectionTitle}>Admin Tools</p>
            <Link href="/dashboard/admin/events" style={styles.navLink}>Events Engine</Link>
            <Link href="/dashboard/admin/scheduling" style={styles.navLink}>Staffing Matrix</Link>
            <Link href="/dashboard/admin/people" style={styles.navLink}>People & Waivers</Link>
            <Link href="/dashboard/admin/comms" style={styles.navLink}>Comms Hub</Link>
          </div>
        </nav>
      </aside>
      <main style={styles.mainContent}>
        <div style={styles.topbar}>
          <div style={styles.topbarUser}>
            <span style={styles.userBadge}>TB</span>
            <span>Welcome, Leader</span>
          </div>
        </div>
        <div style={styles.contentPad}>
          {children}
        </div>
      </main>
    </div>
  );
}

const styles = {
  dashboardWrapper: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: 'var(--color-bg)',
  },
  sidebar: {
    width: '280px',
    backgroundColor: 'var(--color-surface)',
    borderRight: '1px solid var(--color-border)',
    display: 'flex',
    flexDirection: 'column',
  },
  sidebarBrand: {
    padding: '24px',
    borderBottom: '1px solid var(--color-border)',
    color: 'var(--color-primary-dark)',
  },
  sidebarNav: {
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 0',
  },
  navLink: {
    padding: '12px 24px',
    color: 'var(--color-text-main)',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'var(--transition-smooth)',
    borderLeft: '4px solid transparent',
  },
  adminSection: {
    marginTop: '32px',
    paddingTop: '24px',
    borderTop: '1px solid var(--color-border)',
    display: 'flex',
    flexDirection: 'column',
  },
  adminSectionTitle: {
    fontFamily: 'var(--font-bebas)',
    padding: '0 24px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.05em',
    fontSize: '1.2rem',
    marginBottom: '8px'
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  topbar: {
    height: '80px',
    backgroundColor: 'var(--color-surface)',
    borderBottom: '1px solid var(--color-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '0 40px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
  },
  topbarUser: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    fontWeight: '600',
    color: 'var(--color-primary-dark)',
  },
  userBadge: {
    backgroundColor: 'var(--color-primary)',
    color: '#fff',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.2rem',
  },
  contentPad: {
    padding: '32px',
    flex: 1,
  }
};
