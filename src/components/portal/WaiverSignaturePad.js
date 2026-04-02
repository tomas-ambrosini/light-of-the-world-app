"use client";
import React, { useState } from 'react';
import { submitWaiverSignature } from '@/app/actions/waivers';
import { useRouter } from 'next/navigation';

export default function WaiverSignaturePad({ youthName, youthId }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const signedName = e.target.signature.value;
    
    const res = await submitWaiverSignature(youthId, signedName);
    if (res.success) {
      setIsOpen(false);
      router.refresh();
    } else {
      setMessage(res.error || "Submission failed.");
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="btn btn-primary" style={{width: '100%'}}>
        Sign Global Waiver
      </button>
    );
  }

  return (
    <div style={styles.padContainer}>
      <h3 style={styles.padTitle}>Global Liability & Safety Waiver</h3>
      <p style={styles.padText}>
        By typing my full legal name below, I electronically sign and grant permission for <strong>{youthName}</strong> to participate in Light of the World sanctioned events. I agree to the terms of liability release and photo permissions for the current academic year.
      </p>

      {message && <p style={{color: '#ef4444', fontWeight: 'bold'}}>{message}</p>}

      <form onSubmit={handleSubmit} style={styles.formSpace}>
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
          <label style={{fontSize: '0.9rem', fontWeight: 'bold'}}>Full Legal Name</label>
          <input 
            type="text" 
            name="signature" 
            required 
            placeholder="Jane Doe" 
            style={styles.sigInput}
          />
        </div>
        <div style={{display: 'flex', gap: '12px', marginTop: '16px'}}>
          <button type="submit" disabled={loading} className="btn btn-secondary" style={{flex: 1}}>
            {loading ? "Processing..." : "I Agree & Sign"}
          </button>
          <button type="button" onClick={() => setIsOpen(false)} className="btn" style={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  padContainer: { backgroundColor: 'var(--color-bg)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '2px solid var(--color-primary-light)' },
  padTitle: { color: 'var(--color-primary-dark)', fontSize: '1.2rem', marginBottom: '12px' },
  padText: { fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--color-text-muted)', marginBottom: '24px' },
  formSpace: { display: 'flex', flexDirection: 'column', gap: '16px' },
  sigInput: { padding: '14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1.05rem', fontFamily: 'var(--font-body)', outline: 'none', transition: 'var(--transition-smooth)', backgroundColor: 'var(--color-surface)' },
  cancelBtn: { padding: '12px', backgroundColor: 'transparent', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text-muted)'}
};
