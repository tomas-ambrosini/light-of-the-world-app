"use client";
import React, { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import EventSlideOver from './EventSlideOver';

// Configure Localizer for React-Big-Calendar using date-fns
const locales = {
  'en-US': enUS,
};
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function AdminEventsCalendar({ serverEvents }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentView, setCurrentView] = useState("month");

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setCurrentView("agenda");
    }
  }, []);

  // Math translation layer mapping Prisma objects to BigCalendar native shapes
  const mappedEvents = serverEvents.map(ev => ({
    ...ev,
    start: new Date(ev.start_time),
    end: new Date(ev.end_time),
    title: ev.title
  }));

  const eventPropGetter = (event) => {
    // Dynamic styling engine applying brand colors based on age group mapping.
    let bgColor = 'var(--color-primary)';
    if (event.age_group === "ELEMENTARY") bgColor = 'var(--color-accent-green)';
    if (event.age_group === "MIDDLE_SCHOOL") bgColor = 'var(--color-accent-orange)';
    if (event.age_group === "HIGH_SCHOOL") bgColor = 'var(--color-primary-dark)';

    return {
      style: {
        backgroundColor: bgColor,
        borderRadius: 'var(--radius-sm)',
        border: 'none',
        color: '#fff',
        fontFamily: 'var(--font-body)',
        fontWeight: 'bold',
        fontSize: '0.85rem',
        padding: '2px 8px',
        boxShadow: 'var(--shadow-soft)'
      }
    };
  };

  return (
    <div style={styles.wrapper}>
      <div className="card table-scroll-wrapper" style={{height: '80vh', padding: '16px'}}>
        <Calendar
          localizer={localizer}
          events={mappedEvents}
          startAccessor="start"
          endAccessor="end"
          view={currentView}
          onView={(view) => setCurrentView(view)}
          views={['month', 'week', 'day', 'agenda']}
          onSelectEvent={(event) => setSelectedEvent(event)}
          eventPropGetter={eventPropGetter}
          style={{ height: '100%', fontFamily: 'var(--font-body)' }}
        />
      </div>

      {selectedEvent && (
        <EventSlideOver 
          event={selectedEvent} 
          onClose={() => {
            setSelectedEvent(null);
            // Ideally trigger a small refresh here to pull mutated topic strings but standard react state drops correctly on remount.
          }} 
        />
      )}
    </div>
  );
}

const styles = {
  wrapper: { position: 'relative' }
};
