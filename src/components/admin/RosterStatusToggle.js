"use client";
import React, { useState } from 'react';
import { toggleAccountStatus } from '@/app/actions/roster';
import { useRouter } from 'next/navigation';

export default function RosterStatusToggle({ userId, isCurrentlyActive }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    await toggleAccountStatus(userId, isCurrentlyActive);
    router.refresh();
    setLoading(false);
  };

  return (
    <button 
      onClick={handleToggle} 
      disabled={loading}
      style={{
        padding: '6px 12px',
        backgroundColor: isCurrentlyActive ? '#fee2e2' : '#d1fae5',
        color: isCurrentlyActive ? '#991b1b' : '#065f46',
        border: 'none',
        borderRadius: '50px',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}
    >
      {loading ? "..." : (isCurrentlyActive ? "Deactivate" : "Activate")}
    </button>
  );
}
