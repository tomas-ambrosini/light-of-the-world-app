import Link from 'next/link';
import '@/app/globals.css';

export default function DashboardLayout({ children }) {
  return (
    <div className="responsive-dashboard">
      <aside className="responsive-sidebar">
        <div className="responsive-sidebar-brand">
          <h2>LEADER CONSOLE</h2>
        </div>
        <nav className="responsive-sidebar-nav">
          <Link href="/dashboard" className="responsive-sidebar-nav-link">My Hub</Link>
          <Link href="/dashboard/care" className="responsive-sidebar-nav-link">Care Notes</Link>
          <Link href="/dashboard/resources" className="responsive-sidebar-nav-link">Resources</Link>
          
          <div className="responsive-sidebar-admin">
            <p className="responsive-sidebar-admin-title">Admin Tools</p>
            <Link href="/dashboard/admin/events" className="responsive-sidebar-nav-link">Events Engine</Link>
            <Link href="/dashboard/admin/scheduling" className="responsive-sidebar-nav-link">Staffing Matrix</Link>
            <Link href="/dashboard/admin/people" className="responsive-sidebar-nav-link">People & Waivers</Link>
            <Link href="/dashboard/admin/comms" className="responsive-sidebar-nav-link">Comms Hub</Link>
          </div>
        </nav>
      </aside>
      <main className="responsive-main">
        <div className="responsive-topbar">
          <div className="responsive-topbar-user">
            <span className="responsive-user-badge">TB</span>
            <span>Welcome, Leader</span>
          </div>
        </div>
        <div className="responsive-content-pad">
          {children}
        </div>
      </main>
    </div>
  );
}
