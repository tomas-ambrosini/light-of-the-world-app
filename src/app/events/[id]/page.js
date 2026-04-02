import { prisma } from "@/lib/prisma";
import RegistrationWizard from "@/components/public/RegistrationWizard";
import { notFound } from "next/navigation";

export default async function PublicEventPage({ params }) {
  const resolvedParams = await params;
  const eventId = resolvedParams.id;

  const event = await prisma.event.findUnique({
    where: { id: eventId }
  });

  if (!event) notFound();

  return (
    <div className="container" style={styles.wrapper}>
      <div className="card" style={styles.marketingPlacard}>
        <div style={styles.badge}>{event.age_group.replace(/_/g, " ")} EVENT</div>
        <h1 style={styles.title}>{event.title}</h1>
        <p style={{fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '24px'}}>{event.description || "Join us for an incredible gathering! Registration is required."}</p>
        
        <div style={styles.flexDetails}>
          <div style={styles.detailBox}>
            <span style={styles.detailLabel}>DATE & TIME</span>
            <span style={styles.detailValue}>{new Date(event.start_time).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div style={{marginTop: '32px'}}>
        <RegistrationWizard eventId={event.id} paymentUrl={event.payment_redirect_url} />
      </div>
    </div>
  );
}

const styles = {
  wrapper: { maxWidth: '700px', margin: '48px auto', padding: '0 16px' },
  marketingPlacard: { textAlign: 'center', backgroundColor: '#fff', border: 'none', boxShadow: 'var(--shadow-soft)' },
  badge: { display: 'inline-block', backgroundColor: 'var(--color-accent-yellow)', color: 'var(--color-primary-dark)', padding: '6px 16px', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '20px' },
  title: { fontSize: '3.5rem', color: 'var(--color-primary-dark)', marginBottom: '16px' },
  flexDetails: { display: 'flex', justifyContent: 'center', gap: '16px' },
  detailBox: { backgroundColor: 'var(--color-primary-light)', padding: '16px 32px', borderRadius: 'var(--radius-lg)', minWidth: '220px', transition: 'var(--transition-smooth)' },
  detailLabel: { display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', marginBottom: '4px', letterSpacing: '0.05em' },
  detailValue: { display: 'block', fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--color-primary)' }
};
