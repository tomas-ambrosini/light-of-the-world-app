"use client";
import React, { useState } from 'react';
import { toggleAttendance } from '@/app/actions/attendance';

export default function CheckInTablet({ youth, eventId, initialAttendance }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [attendance, setAttendance] = useState(
    initialAttendance.reduce((acc, rec) => {
      acc[rec.participant_id] = true;
      return acc;
    }, {})
  );

  const filteredYouth = youth.filter(y => 
    `${y.first_name} ${y.last_name}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = async (youthId) => {
    const isCurrentlyPresent = !!attendance[youthId];
    
    // Optimistic UI update for lightning speed tablet tapping
    setAttendance(prev => ({ ...prev, [youthId]: !isCurrentlyPresent }));

    const res = await toggleAttendance(youthId, eventId, !isCurrentlyPresent);
    if (!res.success) {
      setAttendance(prev => ({ ...prev, [youthId]: isCurrentlyPresent }));
      alert("Failed to sync attendance.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.searchBar}>
        <input 
          type="text" 
          placeholder="Start typing a name..." 
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          autoFocus
        />
      </div>

      <div style={styles.rosterGrid}>
        {filteredYouth.map(y => {
          const isPresent = !!attendance[y.id];
          const hasWaiver = y.waivers_owned?.some(w => w.status === "VALID");

          return (
            <div 
              className="card"
              key={y.id} 
              style={{
                ...styles.youthCard, 
                backgroundColor: isPresent ? 'var(--color-accent-green)' : 'var(--color-surface)',
                borderColor: isPresent ? 'var(--color-accent-green)' : 'var(--color-border)',
                color: isPresent ? '#fff' : 'var(--color-text-main)'
              }}
              onClick={() => handleToggle(y.id)}
            >
              <div style={styles.cardHeader}>
                <h3 style={{...styles.name, color: isPresent ? '#fff' : 'var(--color-text-main)'}}>{y.first_name} {y.last_name}</h3>
                {!hasWaiver && <span className="badge-missing">NO WAIVER</span>}
                {hasWaiver && <span className="badge-valid">✓ WAIVER</span>}
              </div>
              <div style={{...styles.statusText, color: isPresent ? '#fff' : 'var(--color-text-muted)'}}>
                {isPresent ? "CHECKED IN" : "TAPPING WILL CHECK IN"}
              </div>
            </div>
          );
        })}
        {filteredYouth.length === 0 && (
          <p style={{ padding: '24px', fontSize: '1.5rem', color: 'var(--color-text-muted)' }}>No youth found matching that name.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  searchBar: {
    position: 'sticky',
    top: 0,
    backgroundColor: 'var(--color-bg)',
    paddingBottom: '24px',
    paddingTop: '8px',
    zIndex: 10,
  },
  searchInput: {
    width: '100%',
    padding: '24px',
    fontSize: '2rem',
    borderRadius: 'var(--radius-lg)',
    border: '4px solid var(--color-primary-light)',
    fontFamily: 'var(--font-bebas)',
    letterSpacing: '0.05em',
    outline: 'none',
  },
  rosterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px',
  },
  youthCard: {
    padding: '32px 24px',
    borderRadius: 'var(--radius-xl)',
    borderWidth: '2px',
    borderStyle: 'solid',
    cursor: 'pointer',
    userSelect: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    minHeight: '140px',
    justifyContent: 'center',
    transform: 'translateZ(0)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: '2rem',
    margin: 0,
  },
  statusText: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
  }
};
