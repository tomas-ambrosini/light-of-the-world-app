import Link from 'next/link';
import '@/app/globals.css';

export default function DashboardLayout({ children }) {
  return (
    <div className="responsive-dashboard">
      <aside className="responsive-sidebar">
        <div style={styles.sidebarBrand} className="responsive-sidebar-brand">
          <h2>LEADER CONSOLE</h2>
        </div>
        <nav style={styles.sidebarNav} className="responsive-sidebar-nav">
          <Link href="/dashboard" style={styles.navLink} className="responsive-sidebar-nav-link">My Hub</Link>
          <Link href="/dashboard/care" style={styles.navLink} className="responsive-sidebar-nav-link">Care Notes</Link>
          <Link href="/dashboard/resources" style={styles.navLink} className="responsive-sidebar-nav-link">Resources</Link>
          
          <div style={styles.adminSection} className="responsive-sidebar-admin">
            <p style={styles.adminSectionTitle} className="responsive-sidebar-admin-title">Admin Tools</p>
            <Link href="/dashboard/admin/events" style={styles.navLink} className="responsive-sidebar-nav-link">Events Engine</Link>
            <Link href="/dashboard/admin/scheduling" style={styles.navLink} className="responsive-sidebar-nav-link">Staffing Matrix</Link>
            <Link href="/dashboard/admin/people" style={styles.navLink} className="responsive-sidebar-nav-link">People & Waivers</Link>
            <Link href="/dashboard/admin/comms" style={styles.navLink} className="responsive-sidebar-nav-link">Comms Hub</Link>
          </div>
        </nav>
      </aside>
      <main className="responsive-main">
        <div style={styles.topbar} className="responsive-topbar">
          <div style={styles.topbarUser}>
            <span style={styles.userBadge}>TB</span>
            <span>Welcome, Leader</span>
          </div>
        </div>
        <div style={styles.contentPad} className="responsive-content-pad">
          {children}
        </div>
      </main>
    </div>
  );
}

const styles = {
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
    marginTop: '16px',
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
