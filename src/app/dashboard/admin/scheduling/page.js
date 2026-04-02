import { prisma } from "@/lib/prisma";
import AssignLeaderButton from "@/components/admin/AssignLeaderButton";

export default async function AdminSchedulingPage() {
  const upcomingEvents = await prisma.event.findMany({
    where: { start_time: { gte: new Date() } },
    orderBy: { start_time: 'asc' },
    include: {
      assignments: {
        include: { leader: true }
      }
    }
  });

  const leaders = await prisma.user.findMany({
    where: { role: { in: ["LEADER", "ADMIN", "SUPER_ADMIN"] } },
    include: { leader_availability: true },
    orderBy: { last_name: 'asc' }
  });

  return (
    <div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)', marginBottom: '32px' }}>Event Staffing Matrix</h1>

      {upcomingEvents.length === 0 ? (
        <p>No upcoming events to schedule. Create some in the Events Engine first.</p>
      ) : (
        <div style={styles.grid}>
          {upcomingEvents.map(event => (
            <div key={event.id} style={styles.eventCard}>
              <div style={styles.eventHeader}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{event.title}</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  {new Date(event.start_time).toLocaleDateString()} • {event.age_group.replace('_', ' ')}
                </p>
              </div>

              <div style={styles.staffContainer}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', fontFamily: 'var(--font-bebas)' }}>STAFF ASSIGNMENTS</h3>
                
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {leaders.map(leader => {
                      const assignment = event.assignments.find(a => a.leader_id === leader.id);
                      const currentStatus = assignment ? assignment.status : null;
                      
                      const avail = leader.leader_availability.find(av => {
                        const evtDate = new Date(event.start_time).setHours(0,0,0,0);
                        const avDate = new Date(av.date).setHours(0,0,0,0);
                        return evtDate === avDate;
                      });
                      
                      let availabilityIndicator = "—";
                      let colorMap = { color: 'var(--color-text-muted)' };
                      if (avail) {
                        if (avail.status === "AVAILABLE") { availabilityIndicator = "AVAILABLE"; colorMap.color = '#10b981'; }
                        if (avail.status === "PREFERRED") { availabilityIndicator = "PREFERRED"; colorMap.color = '#0ea5e9'; }
                        if (avail.status === "UNAVAILABLE") { availabilityIndicator = "UNAVAILABLE"; colorMap.color = '#ef4444'; }
                      }

                      return (
                        <tr key={leader.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                          <td style={{ padding: '12px 0' }}>
                            <strong>{leader.first_name} {leader.last_name}</strong>
                          </td>
                          <td style={{ padding: '12px 0', fontSize: '0.8rem', fontWeight: 'bold', ...colorMap }}>
                            {availabilityIndicator}
                          </td>
                          <td style={{ padding: '12px 0', textAlign: 'right' }}>
                            <AssignLeaderButton 
                              eventId={event.id} 
                              leaderId={leader.id} 
                              currentStatus={currentStatus} 
                            />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '32px' },
  eventCard: { backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-subtle)', overflow: 'hidden' },
  eventHeader: { backgroundColor: 'var(--color-bg)', padding: '24px', borderBottom: '2px solid var(--color-border)' },
  staffContainer: { padding: '24px' }
};
