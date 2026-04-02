"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { updateEventDetails, getEventStaffingOptions } from '@/app/actions/events';

export default function EventSlideOver({ event, onClose }) {
  const [loading, setLoading] = useState(false);
  const [staffing, setStaffing] = useState({ assigned: [], available: [] });

  // Event Edit State
  const [topic, setTopic] = useState(event?.topic || "");
  const [resourceUrl, setResourceUrl] = useState(event?.resource_url || "");
  const [adminNotes, setAdminNotes] = useState(event?.admin_notes || "");

  useEffect(() => {
    if (event) {
      setTopic(event.topic || "");
      setResourceUrl(event.resource_url || "");
      setAdminNotes(event.admin_notes || "");
      
      // Fetch dynamic staffing constraints natively
      getEventStaffingOptions(event.id, event.start_time).then(res => setStaffing(res));
    }
  }, [event]);

  if (!event) return null;

  const handleSave = async () => {
    setLoading(true);
    await updateEventDetails(event.id, { topic, resource_url: resourceUrl, admin_notes: adminNotes });
    setLoading(false);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.drawer}>
        <div style={styles.header}>
          <div style={styles.badge}>{event.age_group.replace('_', ' ')}</div>
          <button onClick={onClose} style={styles.closeBtn}>✕ Drop Panel</button>
        </div>

        <div style={styles.scrollArea}>
          <h2 style={styles.title}>{event.title}</h2>
          <p style={styles.timing}>{new Date(event.start_time).toLocaleString()} - {new Date(event.end_time).toLocaleTimeString()}</p>
          
          <div style={styles.actionRow}>
            <Link href={`/dashboard/events/${event.id}/checkin`} className="btn btn-primary" style={{flex: 1}}>DOOR CHECK-IN</Link>
            <Link href={`/dashboard/admin/events/${event.id}/registrations`} className="btn btn-secondary" style={{flex: 1}}>REGISTRATIONS</Link>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionHeader}>Operational Content</h3>
            <label style={styles.label}>Teaching Topic</label>
            <input value={topic} onChange={e => setTopic(e.target.value)} style={styles.input} placeholder="e.g. The Prodigal Son" />
            
            <label style={styles.label}>Resource Link (Google Drive / Slides)</label>
            <input value={resourceUrl} onChange={e => setResourceUrl(e.target.value)} style={styles.input} placeholder="https://docs.google.com/..." />
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionHeader}>Admin Tooling</h3>
            <label style={styles.label}>Logistical Notes & Checklists</label>
            <textarea value={adminNotes} onChange={e => setAdminNotes(e.target.value)} style={{...styles.input, minHeight: '120px'}} placeholder="To-do: buy pizza, print 40 worksheets..."></textarea>
            
            <button onClick={handleSave} disabled={loading} className="btn btn-primary" style={{marginTop: '16px', width: '100%'}}>
              {loading ? "Syncing..." : "Save Operational Data"}
            </button>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionHeader}>Staffing Matrix</h3>
            
            <div style={styles.staffGrid}>
              <div style={styles.staffBox}>
                <h4 style={styles.staffLabel}>Assigned Leaders</h4>
                {staffing.assigned.length === 0 ? <span style={{color: 'var(--color-text-muted)'}}>None</span> : null}
                {staffing.assigned.map(l => <div key={l.id} style={styles.staffPill}>{l.first_name} {l.last_name}</div>)}
              </div>
              
              <div style={styles.staffBox}>
                <h4 style={styles.staffLabel}>Available In Pool</h4>
                {staffing.available.length === 0 ? <span style={{color: 'var(--color-text-muted)'}}>No remaining available volunteers.</span> : null}
                {staffing.available.map(l => <div key={l.id} style={{...styles.staffPill, backgroundColor: 'var(--color-surface)', border: '1px dashed var(--color-border)'}}>{l.first_name} {l.last_name}</div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(29, 89, 147, 0.4)', backdropFilter: 'blur(4px)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' },
  drawer: { width: '600px', maxWidth: '100%', height: '100%', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column', boxShadow: '-10px 0 30px rgba(0,0,0,0.1)', animation: 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)' },
  header: { padding: '24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--color-surface)' },
  badge: { backgroundColor: 'var(--color-accent-yellow)', color: 'var(--color-primary-dark)', padding: '4px 12px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 'bold' },
  closeBtn: { border: 'none', background: 'transparent', color: 'var(--color-text-muted)', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' },
  scrollArea: { padding: '32px', flex: 1, overflowY: 'auto' },
  title: { fontSize: '2.5rem', color: 'var(--color-primary-dark)', marginBottom: '8px' },
  timing: { fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '32px', fontWeight: '500' },
  actionRow: { display: 'flex', gap: '16px', marginBottom: '32px' },
  section: { backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', marginBottom: '24px' },
  sectionHeader: { fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', letterSpacing: '0.05em', color: 'var(--color-text-main)', marginBottom: '16px', borderBottom: '2px solid var(--color-border)', paddingBottom: '8px' },
  label: { display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--color-text-muted)', marginBottom: '8px', marginTop: '16px' },
  input: { width: '100%', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)', fontSize: '1rem', outline: 'none', transition: 'var(--transition-smooth)' },
  staffGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  staffBox: { display: 'flex', flexDirection: 'column', gap: '8px' },
  staffLabel: { fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-text-muted)', textTransform: 'uppercase' },
  staffPill: { padding: '8px 12px', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', borderRadius: 'var(--radius-sm)', fontSize: '0.95rem', fontWeight: '500' }
};
