export default function PublicEventsLayout({ children }) {
  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column'}}>
      <header style={{backgroundColor: '#0f172a', padding: '24px', textAlign: 'center', color: '#fff', borderBottom: '4px solid #3b82f6'}}>
        <h1 style={{fontFamily: 'var(--font-heading)', letterSpacing: '0.05em', margin: 0, fontSize: '1.8rem'}}>Light of the World</h1>
        <p style={{fontFamily: 'var(--font-bebas)', color: '#94a3b8', margin: 0, letterSpacing: '0.1em'}}>YOUTH EVENT REGISTRATION</p>
      </header>
      <main style={{padding: '32px 16px', maxWidth: '800px', margin: '0 auto', width: '100%', flex: 1}}>
        {children}
      </main>
      <footer style={{padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem'}}>
        Powered by Pilar Ministry OS
      </footer>
    </div>
  );
}
