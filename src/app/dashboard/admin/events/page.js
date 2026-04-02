import EventCreator from "@/components/admin/EventCreator";
import { getAllCalendarEvents } from "@/app/actions/events";
import AdminEventsCalendar from "@/components/admin/AdminEventsCalendar";

export default async function AdminEventsPage() {
  const events = await getAllCalendarEvents();

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
        <h1 style={{ fontSize: '3rem', color: 'var(--color-primary-dark)' }}>Calendar Operations Center</h1>
      </div>
      
      <div style={styles.grid}>
        <div>
          <EventCreator />
        </div>
        
        <div style={{minWidth: 0}}>
          <AdminEventsCalendar serverEvents={events} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: '350px 1fr',
    gap: '32px',
    alignItems: 'start'
  }
};
