"use client";
import React, { useState } from 'react';
import { handleClockIn } from '@/app/actions/clockIn';

export default function ClockInButton() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [isClockedIn, setIsClockedIn] = useState(false);

  const performClockIn = async () => {
    setLoading(true);
    setStatus("");
    try {
      const res = await handleClockIn();
      if (res.success) {
        setStatus(res.message);
        setIsClockedIn(!isClockedIn);
      } else {
        setStatus(res.error || "Something went wrong.");
      }
    } catch (err) {
      setStatus("Error connecting to server.");
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <button 
        onClick={performClockIn}
        disabled={loading}
        className={isClockedIn ? "btn btn-secondary" : "btn btn-primary"} 
        style={styles.massiveBtn}
      >
        {loading ? "PROCESSING..." : (isClockedIn ? "CLOCK OUT" : "CLOCK IN NOW")}
      </button>
      {status && (
        <div style={isClockedIn ? styles.statusBoxSuccess : styles.statusBoxOut}>
          {status}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px'
  },
  massiveBtn: {
    padding: '24px 64px',
    fontSize: '2rem',
    borderRadius: 'var(--radius-lg)',
    width: '100%',
    maxWidth: '400px',
  },
  statusBoxSuccess: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    border: '2px solid #34d399'
  },
  statusBoxOut: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    border: '2px solid #fbbf24'
  }
};
