import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function AdminRegistrationsTracker({ params }) {
  const resolvedParams = await params;
  const eventId = resolvedParams.id;

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: {
      registrations: {
        include: { participant: { include: { waivers_owned: { orderBy: { signed_at: 'desc' }, take: 1 } } } },
        orderBy: { registered_at: 'desc' }
      }
    }
  });

  if (!event) notFound();

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--color-primary-dark)', marginBottom: '4px' }}>Registration Analytics</h1>
          <p style={{color: 'var(--color-text-muted)', fontSize: '1.1rem'}}>{event.title} • {new Date(event.start_time).toLocaleDateString()}</p>
        </div>
        <div>
          <Link href={`/events/${event.id}`} target="_blank" style={{padding: '12px 24px', backgroundColor: 'var(--color-primary)', borderRadius: '4px', textDecoration: 'none', color: '#fff', fontWeight: 'bold'}}>
             View Live Public Sign-up Page
          </Link>
        </div>
      </div>

      <div style={{display: 'flex', gap: '16px', marginBottom: '32px'}}>
        <div style={styles.metricCard}>
          <span style={styles.metricTitle}>Total Event Operations Roster</span>
          <span style={styles.metricValue}>{event.registrations.length}</span>
        </div>
        <div style={styles.metricCard}>
          <span style={styles.metricTitle}>Inbound Payment Handoffs</span>
          <span style={styles.metricValue}>{event.registrations.filter(r => r.payment_status !== "COMPLETED").length}</span>
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead style={{backgroundColor: '#f8fafc', borderBottom: '1px solid var(--color-border)', textAlign: 'left', fontSize: '0.85rem', color: 'var(--color-text-muted)'}}>
            <tr>
              <th style={{padding: '12px 16px', fontWeight: 'bold'}}>PARENT EMAIL</th>
              <th style={{padding: '12px 16px', fontWeight: 'bold'}}>YOUTH ATTENDEE</th>
              <th style={{padding: '12px 16px', fontWeight: 'bold'}}>WAIVER COMPLIANCE</th>
              <th style={{padding: '12px 16px', fontWeight: 'bold'}}>PAYMENT STATUS</th>
              <th style={{padding: '12px 16px', fontWeight: 'bold'}}>TIMESTAMP</th>
            </tr>
          </thead>
          <tbody>
            {event.registrations.map(r => {
              const hasWaiver = r.participant.waivers_owned.length > 0 && r.participant.waivers_owned[0].status === "VALID";
              
              return (
                <tr key={r.id} style={{borderBottom: '1px solid var(--color-border)'}}>
                  <td style={{padding: '12px 16px', fontWeight: 'bold', fontSize: '0.9rem'}}>{r.parent_email}</td>
                  <td style={{padding: '12px 16px', color: 'var(--color-text-main)'}}>{r.participant.first_name} {r.participant.last_name}</td>
                  <td style={{padding: '12px 16px'}}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', backgroundColor: hasWaiver ? '#d1fae5' : '#fee2e2', color: hasWaiver ? '#065f46' : '#991b1b' }}>
                      {hasWaiver ? "VALID" : "MISSING"}
                    </span>
                  </td>
                  <td style={{padding: '12px 16px'}}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', backgroundColor: r.payment_status === "COMPLETED" ? '#d1fae5' : '#fef3c7', color: r.payment_status === "COMPLETED" ? '#065f46' : '#92400e' }}>
                      {r.payment_status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td style={{padding: '12px 16px', fontSize: '0.8rem', color: 'var(--color-text-muted)'}}>{new Date(r.registered_at).toLocaleString()}</td>
                </tr>
              )
            })}
            {event.registrations.length === 0 && <tr><td colSpan="5" style={{padding: '16px', textAlign: 'center', color: 'var(--color-text-muted)'}}>No public registrations have explicitly resolved via the pipeline yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const styles = {
  metricCard: { flex: 1, backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', padding: '24px', borderRadius: '8px', display: 'flex', flexDirection: 'column' },
  metricTitle: { fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-text-muted)', marginBottom: '8px' },
  metricValue: { fontSize: '2rem', fontFamily: 'var(--font-heading)', color: 'var(--color-primary-dark)' }
}
