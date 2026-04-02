"use client";
import React, { useState } from 'react';
import { dispatchBroadcastMessage } from '@/app/actions/comms';
import { useRouter } from 'next/navigation';

export default function BroadcastForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    const res = await dispatchBroadcastMessage(formData);

    if (res.success) {
      setMessage("✅ Broadcast dispatched successfully! (Simulated Mode)");
      e.target.reset();
      router.refresh();
    } else {
      setMessage(`❌ Error: ${res.error}`);
    }
    setLoading(false);
  };

  return (
    <div style={styles.card}>
      <h2 style={{color: 'var(--color-primary-dark)', fontSize: '1.5rem', marginBottom: '24px'}}>New Broadcast Dispatch</h2>
      
      {message && <div style={{marginBottom: '16px', fontWeight: 'bold'}}>{message}</div>}

      <form onSubmit={handleSubmit} style={styles.formSpace}>
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Target Audience</label>
            <select name="audience" style={styles.input} required>
              <option value="ALL_PARENTS">All Registered Parents</option>
              <option value="HS_PARENTS">High School Parents Only</option>
              <option value="ALL_LEADERS">Active Leaders</option>
              <option value="ALL_YOUTH">All Youth (App Push/SMS)</option>
            </select>
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Delivery Medium</label>
            <select name="medium" style={styles.input} required>
              <option value="EMAIL">Email Blast</option>
              <option value="SMS">SMS Text Message</option>
              <option value="APP_PUSH">Mobile App Push (Future)</option>
            </select>
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Message Subject</label>
          <input type="text" name="topic" style={styles.input} required placeholder="e.g. Schedule Change for Friday!" />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Message Body</label>
          <textarea name="body_text" style={{...styles.input, minHeight: '120px'}} required placeholder="Draft your message..."></textarea>
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? "Transmitting..." : "Send Broadcast"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: { backgroundColor: 'var(--color-surface)', padding: '32px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-subtle)', border: '1px solid var(--color-border)' },
  formSpace: { display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  inputGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '250px' },
  label: { fontFamily: 'var(--font-bebas)', color: 'var(--color-text-muted)', fontSize: '1.1rem' },
  input: { padding: '12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '1rem', fontFamily: 'var(--font-body)' },
  submitBtn: { alignSelf: 'flex-start', padding: '12px 32px', backgroundColor: 'var(--color-primary-dark)', color: '#fff', border: 'none', borderRadius: 'var(--radius-md)', fontSize: '1.2rem', fontFamily: 'var(--font-bebas)', cursor: 'pointer', marginTop: '8px', transition: 'opacity 0.2s' }
};
