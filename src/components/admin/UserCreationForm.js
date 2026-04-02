"use client";
import React, { useState } from 'react';
import { createSystemUser } from '@/app/actions/roster';
import { useRouter } from 'next/navigation';

export default function UserCreationForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [role, setRole] = useState("YOUTH");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    const res = await createSystemUser(formData);

    if (res.success) {
      setMessage("✅ Roster updated successfully.");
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
      <h3 style={styles.title}>Register New Person</h3>
      {message && <div style={{marginBottom: '16px', fontWeight: 'bold'}}>{message}</div>}

      <form onSubmit={handleSubmit} style={styles.formSpace}>
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>First Name</label>
            <input type="text" name="first_name" required style={styles.input} />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Last Name</label>
            <input type="text" name="last_name" required style={styles.input} />
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>System Role</label>
          <select name="role" required style={styles.input} onChange={(e) => setRole(e.target.value)}>
            <option value="YOUTH">Youth (No Login access needed)</option>
            <option value="PARENT">Parent</option>
            <option value="LEADER">Leader</option>
            <option value="ADMIN">Core Admin</option>
          </select>
        </div>

        {role !== "YOUTH" && (
          <div style={styles.authBox}>
            <p style={{fontSize: '0.8rem', color: '#666', marginBottom: '8px'}}>Because this role requires dashboard access, set their initial login credentials here.</p>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address</label>
                <input type="email" name="email" required style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Temporary Password</label>
                <input type="text" name="password" required style={styles.input} placeholder="e.g. Temp123!" />
              </div>
            </div>
          </div>
        )}

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? "Processing..." : "Add to Roster"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: { backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-subtle)' },
  title: { fontSize: '1.2rem', fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em', color: 'var(--color-primary-dark)', marginBottom: '16px' },
  formSpace: { display: 'flex', flexDirection: 'column', gap: '16px' },
  row: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  inputGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '150px' },
  label: { fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-text-muted)' },
  input: { padding: '10px', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '1rem', fontFamily: 'var(--font-body)' },
  authBox: { backgroundColor: '#f1f5f9', padding: '16px', borderRadius: '4px', border: '1px dashed #cbd5e1' },
  submitBtn: { padding: '12px', backgroundColor: 'var(--color-primary-dark)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 'bold', cursor: 'pointer' }
};
