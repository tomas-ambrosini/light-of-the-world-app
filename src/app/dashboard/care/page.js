import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import CareNoteDraftForm from "@/components/care/CareNoteDraftForm";
import CareTimelineFeed from "@/components/care/CareTimelineFeed";

export default async function DiscipleshipCareDashboard() {
  const session = await getServerSession(authOptions);
  const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";

  // PRIVACY RULES ENFORCED
  const notesQuery = {
    include: { subject: true, author: true },
    orderBy: { created_at: 'desc' },
    take: 100
  };
  if (!isAdmin) {
    notesQuery.where = { author_id: session.user.id };
  }

  const notes = await prisma.userNote.findMany(notesQuery);

  const youthRoster = await prisma.user.findMany({
    where: { role: "YOUTH" },
    orderBy: { last_name: 'asc' }
  });

  return (
    <div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)', marginBottom: '8px' }}>Discipleship Care Hub</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '1.1rem' }}>
        Securely log 1-on-1 pastoral check-ins. Your notes are strictly sealed to you and Core Admins.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) minmax(500px, 1.5fr)', gap: '48px', alignItems: 'start' }}>
        <div>
          <h2 style={styles.sectionHeading}>Draft New Entry</h2>
          <CareNoteDraftForm youthRoster={youthRoster} />
        </div>
        
        <div style={{minWidth: 0}}>
          <h2 style={styles.sectionHeading}>Secure Chronological Records</h2>
          <CareTimelineFeed initialNotes={notes} currentUser={session.user} youthRoster={youthRoster} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  sectionHeading: { fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', color: 'var(--color-text-muted)', letterSpacing: '0.05em', marginBottom: '16px' }
};
