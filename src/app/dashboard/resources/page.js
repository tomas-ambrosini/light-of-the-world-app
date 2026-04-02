import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ResourceCreator from "@/components/resources/ResourceCreator";
import ResourceCard from "@/components/resources/ResourceCard";

export default async function ResourcesPage() {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user?.role === "ADMIN" || session?.user?.role === "SUPER_ADMIN";

  const resources = await prisma.resource.findMany({
    orderBy: { title: 'asc' }
  });

  return (
    <div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)', marginBottom: '32px' }}>Ministry Resource Hub</h1>

      {isAdmin && (
        <div style={{ marginBottom: '48px' }}>
          <ResourceCreator />
        </div>
      )}

      <div style={styles.grid}>
        {resources.map((res) => (
          <ResourceCard key={res.id} resource={res} isAdmin={isAdmin} />
        ))}
        {resources.length === 0 && <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>No resources have been published yet.</p>}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  }
};
