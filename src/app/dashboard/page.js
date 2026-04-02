import ClockInButton from "@/components/dashboard/ClockInButton";
import LeaderAvailabilityForm from "@/components/dashboard/LeaderAvailabilityForm";
import AssignmentCard from "@/components/dashboard/AssignmentCard";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function DashboardHome() {
  const session = await getServerSession(authOptions);
  
  const assignments = await prisma.eventAssignment.findMany({
    where: { leader_id: session.user.id },
    include: { event: true },
    orderBy: { event: { start_time: 'asc' } }
  });

  const hoursData = await prisma.leaderClockIn.aggregate({
    where: { leader_id: session.user.id },
    _sum: { total_minutes_logged: true }
  });
  const totalMins = hoursData._sum.total_minutes_logged || 0;
  const hoursDisp = (totalMins / 60).toFixed(1);

  return (
    <div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)' }}>My Hub</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '1.1rem' }}>
        Welcome back, {session.user.first_name}.
      </p>

      <div style={styles.clockInCard}>
        <h2 style={styles.clockInTitle}>Ready to serve?</h2>
        <p style={{ marginBottom: '32px' }}>Clock in to log your hours and alert the Admin team that you are present on-site.</p>
        <ClockInButton />
      </div>

      <div style={styles.dashboardGrid}>
        <div>
          <LeaderAvailabilityForm />
        </div>

        <div style={styles.assignmentsBlock}>
          <h3 style={styles.assignmentsTitle}>My Upcoming Shifts</h3>
          {assignments.length > 0 ? (
            assignments.map(a => <AssignmentCard key={a.id} assignment={a} />)
          ) : (
            <p style={{color: 'var(--color-text-muted)'}}>You have no scheduled shifts right now.</p>
          )}
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statLabel}>Total Hours Served</h3>
          <p style={styles.statValue}>{hoursDisp} hrs</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statLabel}>Total Shifts</h3>
          <p style={styles.statValue}>{assignments.length}</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statLabel}>Next Event</h3>
          <p style={styles.statValue}>{assignments.length > 0 ? new Date(assignments[0].event.start_time).toLocaleDateString() : 'N/A'}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  clockInCard: { backgroundColor: 'var(--color-surface)', padding: '48px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-subtle)', textAlign: 'center', border: '2px solid var(--color-primary-light)', marginBottom: '48px', },
  clockInTitle: { fontSize: '2.5rem', },
  dashboardGrid: { display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 2fr)', gap: '24px', marginBottom: '48px' },
  assignmentsBlock: { backgroundColor: 'var(--color-bg)', padding: '24px', borderRadius: 'var(--radius-lg)' },
  assignmentsTitle: { fontSize: '1.8rem', marginBottom: '16px', color: 'var(--color-primary-dark)' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', },
  statCard: { backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-subtle)', borderLeft: '4px solid var(--color-secondary)', },
  statLabel: { fontFamily: 'var(--font-bebas)', color: 'var(--color-text-muted)', fontSize: '1.2rem', marginBottom: '8px', },
  statValue: { fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text-main)', }
};
