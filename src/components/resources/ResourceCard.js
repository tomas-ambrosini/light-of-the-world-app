"use client";
import React from 'react';
import { deleteResource } from '@/app/actions/resources';
import { useRouter } from 'next/navigation';

export default function ResourceCard({ resource, isAdmin }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm("Remove this resource link?")) {
      await deleteResource(resource.id);
      router.refresh();
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.typeBadge}>{resource.type.replace('_', ' ')}</div>
        {isAdmin && <button onClick={handleDelete} style={styles.deleteBtn}>✕</button>}
      </div>
      
      <h3 style={styles.title}>{resource.title}</h3>
      
      <div style={styles.metaInfo}>
        {resource.age_group ? <span>{resource.age_group.replace('_', ' ')}</span> : <span>General Ministry Wide</span>}
      </div>

      <a href={resource.content_url} target="_blank" rel="noopener noreferrer" style={styles.accessBtn}>
        OPEN RESOURCE
      </a>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: 'var(--color-surface)',
    padding: '24px',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-subtle)',
    borderTop: '4px solid var(--color-primary)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '200px'
  },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '16px' },
  typeBadge: { backgroundColor: 'var(--color-bg)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-text-muted)' },
  deleteBtn: { background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' },
  title: { fontSize: '1.4rem', color: 'var(--color-primary-dark)', marginBottom: '8px' },
  metaInfo: { fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '24px', fontWeight: 'bold' },
  accessBtn: { display: 'block', textAlign: 'center', backgroundColor: 'var(--color-primary-light)', padding: '12px', borderRadius: 'var(--radius-sm)', textDecoration: 'none', color: 'var(--color-primary-dark)', fontFamily: 'var(--font-bebas)', fontSize: '1.2rem', letterSpacing: '0.05em', transition: 'all 0.2s', cursor: 'pointer' }
};
