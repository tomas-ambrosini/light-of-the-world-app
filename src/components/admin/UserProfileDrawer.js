"use client";
import React, { useState, useEffect } from 'react';
import { updateUserProfile } from '@/app/actions/people';
import { useRouter } from 'next/navigation';

export default function UserProfileDrawer({ user, onClose }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("YOUTH");
  const [status, setStatus] = useState("ACTIVE");

  useEffect(() => {
    if (user) {
      setFirstName(user.first_name || "");
      setLastName(user.last_name || "");
      setEmail(user.email || "");
      setRole(user.role || "YOUTH");
      setStatus(user.account_status || "PENDING_ONBOARDING");
    }
  }, [user]);

  if (!user) return null;

  const handleSave = async () => {
    setLoading(true);
    setMsg("");
    const res = await updateUserProfile(user.id, {
      first_name: firstName,
      last_name: lastName,
      email: email,
      role: role,
      account_status: status
    });
    if (res.success) {
      setMsg("✅ Profile Updated");
      router.refresh();
      // Auto close after 1 sec
      setTimeout(() => { onClose(); }, 1000);
    } else {
      setMsg(`❌ Error: ${res.error}`);
    }
    setLoading(false);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.drawer} className="responsive-drawer">
        <div style={styles.header}>
          <div style={styles.badge}>{role.replace('_', ' ')}</div>
          <button onClick={onClose} style={styles.closeBtn}>✕ Close Profile</button>
        </div>

        <div style={styles.scrollArea}>
          <h2 style={styles.title}>{user.first_name} {user.last_name}</h2>
          <p style={styles.timing}>System ID: {user.id.split('-')[0]}...</p>
          
          <div style={styles.section}>
            <h3 style={styles.sectionHeader}>Core Identity</h3>
            <div style={{display: 'flex', gap: '16px'}}>
              <div style={{flex: 1}}>
                <label style={styles.label}>First Name</label>
                <input value={firstName} onChange={e => setFirstName(e.target.value)} style={styles.input} />
              </div>
              <div style={{flex: 1}}>
                <label style={styles.label}>Last Name</label>
                <input value={lastName} onChange={e => setLastName(e.target.value)} style={styles.input} />
              </div>
            </div>
            
            <label style={styles.label}>Email Address</label>
            <input value={email} onChange={e => setEmail(e.target.value)} style={styles.input} placeholder="(Optional for Youth)" />
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionHeader}>Access Constraints</h3>
            <label style={styles.label}>Global Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} style={styles.input}>
              <option value="YOUTH">Youth Participant</option>
              <option value="PARENT">Parent / Guardian</option>
              <option value="LEADER">Volunteer Leader</option>
              <option value="LIT">Leader In Training</option>
              <option value="ADMIN">Core Admin</option>
              <option value="SUPER_ADMIN">Super Admin</option>
            </select>
            
            <label style={styles.label}>Login Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} style={{...styles.input, backgroundColor: status === 'ACTIVE' ? 'var(--color-surface)' : '#fee2e2'}}>
              <option value="ACTIVE">Active</option>
              <option value="PENDING_ONBOARDING">Pending Onboarding</option>
              <option value="INACTIVE">Suspended / Inactive</option>
            </select>
          </div>

          {msg && <div style={{marginBottom: '16px', fontWeight: 'bold'}}>{msg}</div>}

          <button onClick={handleSave} disabled={loading} className="btn btn-primary" style={{width: '100%', padding: '16px'}}>
            {loading ? "Syncing..." : "Update Master Record"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(29, 89, 147, 0.4)', backdropFilter: 'blur(4px)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' },
  drawer: { width: '500px', maxWidth: '100%', height: '100%', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column', boxShadow: '-10px 0 30px rgba(0,0,0,0.1)', animation: 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)' },
  header: { padding: '24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--color-surface)' },
  badge: { backgroundColor: 'var(--color-primary-dark)', color: '#fff', padding: '4px 12px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 'bold' },
  closeBtn: { border: 'none', background: 'transparent', color: 'var(--color-text-muted)', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' },
  scrollArea: { padding: '32px', flex: 1, overflowY: 'auto' },
  title: { fontSize: '2.5rem', color: 'var(--color-primary-dark)', marginBottom: '4px' },
  timing: { fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '32px', fontWeight: 'bold', fontFamily: 'monospace' },
  section: { backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', marginBottom: '24px' },
  sectionHeader: { fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', letterSpacing: '0.05em', color: 'var(--color-text-main)', marginBottom: '16px', borderBottom: '2px solid var(--color-border)', paddingBottom: '8px' },
  label: { display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--color-text-muted)', marginBottom: '8px', marginTop: '16px' },
  input: { width: '100%', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)', fontSize: '1rem', outline: 'none', transition: 'var(--transition-smooth)' },
};
