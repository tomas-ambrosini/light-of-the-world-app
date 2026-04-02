"use client";
import React, { useState } from 'react';
import { submitCareNote } from '@/app/actions/care';
import { useRouter } from 'next/navigation';

export default function CareNoteDraftForm({ youthRoster }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    const res = await submitCareNote(formData);

    if (res.success) {
      setMessage("✅ Pastoral note securely logged.");
      e.target.reset();
      router.refresh();
      setTimeout(() => setMessage(""), 3000);
    } else {
      setMessage(`❌ Error: ${res.error}`);
    }
    setLoading(false);
  };

  return (
    <div style={styles.card}>
      {message && <div style={{marginBottom: '16px', fontWeight: 'bold', color: '#10b981'}}>{message}</div>}
      
      <form onSubmit={handleSubmit} style={styles.formSpace}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Select Youth</label>
          <select name="youth_id" style={styles.input} required>
            <option value="">- Choose -</option>
            {youthRoster.map(y => (
              <option key={y.id} value={y.id}>{y.first_name} {y.last_name}</option>
            ))}
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Note Category</label>
          <select name="note_category" style={styles.input} required>
            <option value="GENERAL">General Pastoral Check-in</option>
            <option value="PRAYER_REQUEST">Prayer Request</option>
            <option value="PASTORAL_FOLLOW_UP">Requires Follow Up</option>
            <option value="BEHAVIORAL">Behavioral Status</option>
            <option value="FAMILY_CONTEXT">Family Context Update</option>
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Secure Note Details</label>
          <textarea 
            name="note_text" 
            style={{...styles.input, minHeight: '120px'}} 
            required 
            placeholder="Log your discussion context..."
          ></textarea>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '4px', border: '1px solid #fca5a5'}}>
          <input type="checkbox" id="flagAdmin" name="requires_admin_attention" />
          <label htmlFor="flagAdmin" style={{color: '#991b1b', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem'}}>
            Flag for Core Admin Attention immediately
          </label>
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? "Encrypting Log..." : "Log Care Note securely"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: { backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-subtle)', border: '1px solid var(--color-border)' },
  formSpace: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontFamily: 'var(--font-bebas)', color: 'var(--color-text-muted)', fontSize: '1.2rem', letterSpacing: '0.05em' },
  input: { padding: '12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '1rem', fontFamily: 'var(--font-body)' },
  submitBtn: { alignSelf: 'flex-start', padding: '12px 32px', backgroundColor: 'var(--color-primary-dark)', color: '#fff', border: 'none', borderRadius: 'var(--radius-md)', fontSize: '1.2rem', fontFamily: 'var(--font-bebas)', cursor: 'pointer', marginTop: '8px' }
};
