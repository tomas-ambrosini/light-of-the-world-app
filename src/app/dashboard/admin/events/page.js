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
      
      <div className="responsive-grid">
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
