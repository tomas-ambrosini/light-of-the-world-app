"use client";
import React, { useState } from 'react';
import { submitLeaderAvailability } from '@/app/actions/scheduling';
import { useRouter } from 'next/navigation';

export default function LeaderAvailabilityForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const dateStr = e.target.date.value;
    const status = e.target.status.value;
    
    const res = await submitLeaderAvailability(dateStr, status);
    if(res.success) {
      setMessage(`✅ Submitted ${status.toLowerCase()} status.`);
      router.refresh();
      setTimeout(() => setMessage(""), 3000);
    } else {
      setMessage("❌ Failed to submit.");
    }
    setLoading(false);
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Submit Future Availability</h3>
      <p style={{fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '16px'}}>
        Let the Admin team know ahead of time if you can serve.
      </p>

      {message && <div style={{marginBottom: '16px', fontWeight: 'bold'}}>{message}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
        <input type="date" name="date" required style={styles.input} />
        <select name="status" style={styles.input}>
          <option value="AVAILABLE">Available to Serve</option>
          <option value="PREFERRED">Highly Preferred / Dedicated</option>
          <option value="UNAVAILABLE">Unavailable / Time Off</option>
        </select>
        <button type="submit" disabled={loading} style={styles.btn}>Submit Entry</button>
      </form>
    </div>
  );
}

const styles = {
  card: { backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-md)', borderTop: '4px solid #10b981', boxShadow: 'var(--shadow-subtle)' },
  title: { fontSize: '1.2rem', marginBottom: '8px', color: 'var(--color-primary-dark)' },
  input: { padding: '12px', border: '1px solid var(--color-border)', borderRadius: '4px' },
  btn: { padding: '12px 16px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer'}
};
