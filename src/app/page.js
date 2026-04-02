import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContainer}>
          <div style={styles.heroContent}>
            <h1 style={styles.title}>You Are The Light of the World</h1>
            <p style={styles.subtitle}>
              A vibrant, welcoming Catholic Youth Ministry where teens encounter Christ, build lifelong friendships, and discover their true purpose.
            </p>
            <div style={styles.heroButtons}>
              <Link href="/ministries" className="btn btn-primary" style={styles.mainBtn}>
                Find Your Ministry
              </Link>
              <Link href="/about" className="btn btn-secondary" style={styles.secBtn}>
                Our Vision
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ministries Preview */}
      <section style={styles.sectionAlt}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Where Do I Fit In?</h2>
          <div style={styles.ministryGrid}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Elementary</h3>
              <p style={styles.cardText}>Foundational faith filled with profound joy and authentic community building.</p>
              <Link href="/ministries/elementary" style={styles.cardLink}>Learn More &rarr;</Link>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Middle School</h3>
              <p style={styles.cardText}>Engaging sessions navigating the transition into teenage years through the truth of the Gospel.</p>
              <Link href="/ministries/middle-school" style={styles.cardLink}>Learn More &rarr;</Link>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>High School</h3>
              <p style={styles.cardText}>Deep theological exploration, sacramental focus, and preparing to be lights in the world.</p>
              <Link href="/ministries/high-school" style={styles.cardLink}>Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community / Parent Impact Section */}
      <section style={styles.section}>
        <div className="container" style={styles.impactContainer}>
          <div style={styles.impactText}>
            <h2 style={styles.sectionTitle} style={{ textAlign: 'left', marginBottom: '16px' }}>A Ministry of "Big Siblings"</h2>
            <p style={styles.impactPara}>
              We believe in relational ministry. Our leaders aren't just chaperones; they are mentors stepping into the role of older brothers and sisters in Christ. We foster a safe, welcoming environment where your teen is loved, challenged, and known.
            </p>
            <Link href="/parents" className="btn btn-primary">Parent Hub</Link>
          </div>
          {/* A placeholder for a beautiful image */}
          <div style={styles.impactImagePlaceholder}>
            <span style={{color: 'var(--color-primary-dark)', fontFamily: 'var(--font-bebas)', fontSize: '1.5rem'}}>
              [ Authentic Youth Community Image ]
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

const styles = {
  hero: {
    backgroundColor: 'var(--color-primary-light)',
    padding: '120px 0',
    textAlign: 'center',
    borderBottom: '4px solid var(--color-primary)',
  },
  heroContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  heroContent: {
    maxWidth: '800px',
  },
  title: {
    fontSize: '4.5rem',
    color: 'var(--color-primary-dark)',
    lineHeight: '1.1',
    marginBottom: '24px',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: 'var(--color-text-main)',
    marginBottom: '40px',
    maxWidth: '600px',
    margin: '0 auto 40px auto',
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
  },
  mainBtn: {
    fontSize: '1.25rem',
    padding: '16px 32px',
  },
  secBtn: {
    fontSize: '1.25rem',
    padding: '16px 32px',
    backgroundColor: 'transparent',
    border: '2px solid var(--color-primary)',
    color: 'var(--color-primary-dark)',
  },
  section: {
    padding: '80px 0',
  },
  sectionAlt: {
    padding: '80px 0',
    backgroundColor: 'var(--color-surface)',
  },
  sectionTitle: {
    fontSize: '3rem',
    textAlign: 'center',
    color: 'var(--color-primary-dark)',
    marginBottom: '48px',
  },
  ministryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
  },
  card: {
    backgroundColor: 'var(--color-bg)',
    padding: '40px 32px',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-subtle)',
    borderTop: '6px solid var(--color-secondary)',
    transition: 'transform 0.2s',
  },
  cardTitle: {
    fontSize: '2.5rem',
    color: 'var(--color-text-main)',
    marginBottom: '16px',
  },
  cardText: {
    color: 'var(--color-text-muted)',
    marginBottom: '24px',
  },
  cardLink: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.25rem',
    color: 'var(--color-primary-dark)',
  },
  impactContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '64px',
    flexWrap: 'wrap',
  },
  impactText: {
    flex: '1 1 400px',
  },
  impactPara: {
    fontSize: '1.1rem',
    color: 'var(--color-text-muted)',
    marginBottom: '32px',
  },
  impactImagePlaceholder: {
    flex: '1 1 400px',
    backgroundColor: 'var(--color-secondary-light)',
    height: '400px',
    borderRadius: 'var(--radius-lg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px dashed var(--color-secondary)',
  }
};
