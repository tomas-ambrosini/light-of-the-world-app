import { prisma } from "@/lib/prisma";
import BroadcastForm from "@/components/admin/BroadcastForm";

export default async function CommsHubPage() {
  const logs = await prisma.communicationLog.findMany({
    orderBy: { sent_at: 'desc' },
    include: { sender: true },
    take: 20
  });

  return (
    <div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)', marginBottom: '8px' }}>Communications Hub</h1>
      <p style={{color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '1.1rem'}}>
        Targeted broadcast engine. (Simulated logging mode active for Phase 5 testing).
      </p>

      <div style={styles.grid}>
        <div>
          <BroadcastForm />
        </div>

        <div>
          <h2 style={{fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', marginBottom: '16px', color: 'var(--color-text-muted)', letterSpacing: '0.05em'}}>Dispatch Logs</h2>
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            {logs.length === 0 ? (
              <div style={{padding: '24px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)'}}>No communications sent yet.</div>
            ) : (
              logs.map(log => (
                <div key={log.id} style={styles.logCard}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '4px'}}>
                    <span style={{fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--color-primary-dark)'}}>{log.topic}</span>
                    <span style={{fontSize: '0.8rem', backgroundColor: '#e2e8f0', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold'}}>{log.medium}</span>
                  </div>
                  <div style={{fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '12px'}}>
                    To: <strong>{log.audience.replace('_', ' ')}</strong> • Sent by {log.sender.first_name} on {new Date(log.sent_at).toLocaleDateString()}
                  </div>
                  <div style={{borderTop: '1px dashed var(--color-border)', paddingTop: '12px', fontSize: '0.95rem', whiteSpace: 'pre-wrap', color: 'var(--color-text-main)'}}>
                    {log.body_text}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'minmax(400px, 1.5fr) minmax(300px, 1fr)', gap: '32px' },
  logCard: { backgroundColor: 'var(--color-surface)', padding: '16px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)', boxShadow: 'var(--shadow-subtle)'}
}
