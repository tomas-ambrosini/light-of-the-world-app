"use client";
import React, { useState } from 'react';
import { processAssignment } from '@/app/actions/scheduling';
import { useRouter } from 'next/navigation';

export default function AssignmentCard({ assignment }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAction = async (actionStr) => {
    setLoading(true);
    const res = await processAssignment(assignment.event_id, assignment.leader_id, actionStr);
    if(res.success) {
      router.refresh();
    } else {
      alert("Error processing choice.");
      setLoading(false);
    }
  };

  const isConfirmed = assignment.status === "CONFIRMED";
  const isDeclined = assignment.status === "DECLINED";

  return (
    <div style={{...styles.card, borderColor: isConfirmed ? '#10b981' : isDeclined ? '#ef4444' : '#f59e0b'}}>
      <div>
        <h4 style={{fontSize: '1.2rem', margin: '0 0 4px 0'}}>{assignment.event.title}</h4>
        <p style={{margin: 0, color: 'var(--color-text-muted)'}}>
          {new Date(assignment.event.start_time).toLocaleDateString()}
        </p>
      </div>
      
      {assignment.status === "SUGGESTED" ? (
        <div style={{display: 'flex', gap: '8px'}}>
          <button onClick={() => handleAction("CONFIRM")} disabled={loading} style={{...styles.btn, backgroundColor: '#10b981'}}>Confirm</button>
          <button onClick={() => handleAction("DECLINE")} disabled={loading} style={{...styles.btn, backgroundColor: '#ef4444'}}>Decline</button>
        </div>
      ) : (
        <span style={{fontWeight: 'bold', color: isConfirmed ? '#10b981' : '#ef4444'}}>
          {assignment.status}
        </span>
      )}
    </div>
  );
}

const styles = {
  card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: 'var(--color-surface)', borderLeft: '4px solid', borderRadius: 'var(--radius-sm)', marginBottom: '8px', boxShadow: 'var(--shadow-subtle)' },
  btn: { padding: '8px 16px', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }
}
