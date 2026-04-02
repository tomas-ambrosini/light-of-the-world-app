import { getFullRoster } from "@/app/actions/people";
import UserCreationForm from "@/components/admin/UserCreationForm";
import UserRosterTable from "@/components/admin/UserRosterTable";

export default async function FullRosterAdminPage() {
  const users = await getFullRoster();

  return (
    <div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)', marginBottom: '8px' }}>Roster Management</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '1.1rem' }}>
        Create, suspend, and mutate underlying Database profiles and Role structures globally.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '32px', alignItems: 'start' }}>
        <div>
          <UserCreationForm />
        </div>
        
        <div style={{ minWidth: 0 }}>
          <UserRosterTable data={users} />
        </div>
      </div>
    </div>
  );
}
