"use client";
import React, { useState } from 'react';
import { processAssignment } from '@/app/actions/scheduling';
import { useRouter } from 'next/navigation';

export default function AssignLeaderButton({ eventId, leaderId, currentStatus }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAssign = async () => {
    setLoading(true);
    const res = await processAssignment(eventId, leaderId, "SUGGEST");
    if (res.success) {
      router.refresh();
    } else {
      alert("Failed to assign.");
      setLoading(false);
    }
  };

  const handleForceConfirm = async () => {
    setLoading(true);
    const res = await processAssignment(eventId, leaderId, "FORCE_CONFIRM");
    if (res.success) {
      router.refresh();
    } else {
      alert("Failed to confirm.");
      setLoading(false);
    }
  };

  if (currentStatus === "CONFIRMED") {
    return <span style={styles.badgeSuccess}>CONFIRMED</span>;
  }
  
  if (currentStatus === "SUGGESTED") {
    return (
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'flex-end' }}>
        <span style={styles.badgeWarning}>PENDING</span>
        <button onClick={handleForceConfirm} disabled={loading} style={styles.actionBtn}>
          {loading ? "..." : "Force Confirm"}
        </button>
      </div>
    );
  }

  if (currentStatus === "DECLINED") {
    return <span style={styles.badgeDanger}>DECLINED</span>;
  }

  return (
    <button onClick={handleAssign} disabled={loading} style={styles.assignBtn}>
      {loading ? "..." : "Assign"}
    </button>
  );
}

const styles = {
  assignBtn: { padding: '8px 16px', backgroundColor: 'var(--color-primary-dark)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  actionBtn: { padding: '4px 8px', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' },
  badgeSuccess: { backgroundColor: '#d1fae5', color: '#065f46', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' },
  badgeWarning: { backgroundColor: '#fef3c7', color: '#92400e', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' },
  badgeDanger: { backgroundColor: '#fee2e2', color: '#991b1b', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }
};
