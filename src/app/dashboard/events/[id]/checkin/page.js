import CheckInTablet from "@/components/admin/CheckInTablet";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CheckInPage({ params }) {
  const resolvedParams = await params;
  const eventId = resolvedParams.id;

  const event = await prisma.event.findUnique({
    where: { id: eventId }
  });

  if (!event) return <div>Event not found.</div>;

  const youthQuery = {
    where: { role: "YOUTH" },
    include: { waivers_owned: true },
    orderBy: { first_name: 'asc' }
  };

  const youthList = await prisma.user.findMany(youthQuery);

  const attendanceRecords = await prisma.participantAttendance.findMany({
    where: { event_id: eventId },
    select: { participant_id: true }
  });

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)' }}>DOOR CHECK-IN</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
            {event.title} • {new Date(event.start_time).toLocaleDateString()}
          </p>
        </div>
        <Link href="/dashboard/admin/events" style={styles.backBtn}>Exit Check-In</Link>
      </div>

      <CheckInTablet youth={youthList} eventId={event.id} initialAttendance={attendanceRecords} />
    </div>
  );
}

const styles = {
  backBtn: {
    padding: '12px 24px',
    backgroundColor: 'var(--color-surface)',
    border: '2px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    textDecoration: 'none',
    color: 'var(--color-text-muted)',
    fontWeight: 'bold'
  }
};
