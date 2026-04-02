"use client";
import React, { useState } from 'react';
import { createResource } from '@/app/actions/resources';
import { useRouter } from "next/navigation";

export default function ResourceCreator() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    const res = await createResource(formData);

    if (res.success) {
      setMessage("✅ Resource linked successfully!");
      e.target.reset();
      router.refresh();
    } else {
      setMessage(`❌ Error: ${res.error}`);
    }
    setLoading(false);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Add Ministry Resource</h2>
      {message && <div style={{ marginBottom: '16px', fontWeight: 'bold' }}>{message}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Title</label>
            <input type="text" name="title" style={styles.input} required placeholder="e.g. MS Fall Connect Group Guide" />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>External URL</label>
            <input type="url" name="content_url" style={styles.input} required placeholder="https://docs.google.com/..." />
          </div>
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Resource Type</label>
            <select name="type" style={styles.input} required>
              <option value="GOOGLE_DOC">Google Doc</option>
              <option value="GOOGLE_DRIVE">Google Drive Folder</option>
              <option value="EXTERNAL_LINK">External Web Link</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Age Group Filter</label>
            <select name="age_group" style={styles.input}>
              <option value="">All Ages (Global)</option>
              <option value="ELEMENTARY">Elementary</option>
              <option value="MIDDLE_SCHOOL">Middle School</option>
              <option value="HIGH_SCHOOL">High School</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={loading}>
          {loading ? "Linking..." : "Link Resource"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: 'var(--color-surface)',
    padding: '24px',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-subtle)',
    border: '1px solid var(--color-border)',
  },
  title: {
    color: 'var(--color-primary-dark)',
    marginBottom: '24px',
    fontSize: '1.5rem',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  formRow: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  formGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '200px' },
  label: { fontFamily: 'var(--font-bebas)', fontSize: '1.1rem', color: 'var(--color-text-muted)' },
  input: { padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)' },
  submitBtn: { padding: '12px 24px', fontSize: '1.1rem', marginTop: '8px', alignSelf: 'flex-start', borderRadius: 'var(--radius-sm)' }
};
