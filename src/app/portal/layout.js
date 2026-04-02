export default function PortalLayout({ children }) {
  return (
    <div style={styles.wrapper}>
      <header style={styles.header}>
        <h1 style={styles.brand}>Light of the World</h1>
        <p style={{fontFamily: 'var(--font-bebas)', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.1em'}}>PARENT PORTAL</p>
      </header>
      <main style={styles.main}>
        {children}
      </main>
    </div>
  );
}

const styles = {
  wrapper: { minHeight: '100vh', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column' },
  header: { padding: '24px', backgroundColor: 'var(--color-primary-dark)', color: '#fff', textAlign: 'center', borderBottom: '4px solid var(--color-primary)' },
  brand: { fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '0.05em', margin: '0 0 8px 0' },
  main: { flex: 1, padding: '32px 16px', maxWidth: '800px', margin: '0 auto', width: '100%' }
}
