"use client";
import React, { useState } from 'react';
import { createEvent, generateEventSeries } from '@/app/actions/events';
import { useRouter } from "next/navigation";

export default function EventCreator() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSeries, setIsSeries] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    let res;

    if (isSeries) {
      res = await generateEventSeries(formData);
    } else {
      res = await createEvent(formData);
    }

    if (res.success) {
      setMessage(`✅ ${isSeries ? "Series generated successfully!" : "Event created successfully!"}`);
      e.target.reset();
      router.refresh(); // Automatically re-fetches the Calendar dataset!
    } else {
      setMessage(`❌ Error: ${res.error}`);
    }
    setLoading(false);
  };

  return (
    <div className="card">
      <h2 style={styles.title}>Create New Event</h2>
      
      {message && <div style={{ marginBottom: '16px', fontWeight: 'bold' }}>{message}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label}>{isSeries ? "Series Base Title" : "Event Title"}</label>
          <input type="text" name="title" style={styles.input} required placeholder="e.g. Fall Retreat Kickoff" />
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>{isSeries ? "First Date" : "Date"}</label>
            <input type="date" name={isSeries ? "start_date" : "date"} style={styles.input} required />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Age Group</label>
            <select name="age_group" style={styles.input} required>
              <option value="ELEMENTARY">Elementary</option>
              <option value="MIDDLE_SCHOOL">Middle School</option>
              <option value="HIGH_SCHOOL">High School</option>
              <option value="YOUNG_ADULT">Young Adult</option>
              <option value="ALL">All Ages</option>
            </select>
          </div>
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Start Time</label>
            <input type="time" name="start_time" style={styles.input} required />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>End Time</label>
            <input type="time" name="end_time" style={styles.input} required />
          </div>
        </div>

        <div style={{...styles.formGroup, backgroundColor: 'var(--color-primary-light)', padding: '16px', borderRadius: 'var(--radius-md)'}}>
          <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', color: 'var(--color-primary-dark)'}}>
            <input type="checkbox" checked={isSeries} onChange={(e) => setIsSeries(e.target.checked)} />
            Generate as Recurring Weekly Series?
          </label>
          {isSeries && (
            <div style={{marginTop: '12px'}}>
              <label style={styles.label}>Number of Weeks</label>
              <select name="weeks" style={styles.input}>
                <option value="4">4 Weeks (1 Month)</option>
                <option value="8">8 Weeks (2 Months)</option>
                <option value="12">12 Weeks (~1 Semester)</option>
                <option value="16">16 Weeks</option>
              </select>
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={loading}>
          {loading ? "Generating Engine Entities..." : isSeries ? "Generate Complete Series" : "Create Event"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  title: {
    color: 'var(--color-primary-dark)',
    marginBottom: '24px',
    fontSize: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  formRow: {
    display: 'flex',
    gap: '16px',
  },
  formGroup: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.2rem',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.05em'
  },
  input: {
    padding: '12px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    fontFamily: 'var(--font-body)',
  },
  submitBtn: {
    padding: '16px',
    fontSize: '1.2rem',
    marginTop: '16px',
  }
};
