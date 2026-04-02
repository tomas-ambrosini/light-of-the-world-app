"use client";
import React, { useState } from 'react';
import { processPublicRegistration } from '@/app/actions/public';

export default function RegistrationWizard({ eventId, paymentUrl }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.target);
    const res = await processPublicRegistration(formData);

    if (res.success) {
      setStep(3);
    } else if (res.requiresWaiver) {
      setStep(2);
    } else {
      setError(res.error || "A processing error occurred.");
    }
    setLoading(false);
  };

  if (step === 3) {
    return (
      <div className="card" style={styles.successCard}>
        <h2 style={{color: 'var(--color-primary-dark)', fontSize: '2rem', marginBottom: '8px', fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em'}}>Registration Secured!</h2>
        <p style={{color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '1.2rem'}}>Your spot is safely reserved. The final step is to complete your digital payment.</p>
        <a href={paymentUrl || "https://parishsoft.com/demo"} target="_blank" rel="noreferrer" className="btn btn-primary" style={{width: '100%'}}>
          Complete Payment via ParishSoft 💳
        </a>
      </div>
    );
  }

  return (
    <div className="card" style={styles.card}>
      <h2 style={{fontSize: '2.5rem', color: 'var(--color-primary-dark)', marginBottom: '16px', fontFamily: 'var(--font-heading)'}}>
        {step === 2 ? "Safety Waiver Required ⚠️" : "Register Now"}
      </h2>
      
      {error && <div style={{color: '#b91c1c', fontWeight: 'bold', marginBottom: '16px', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '4px'}}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.formSpace}>
        <input type="hidden" name="event_id" value={eventId} />

        <div style={{...styles.stage, display: step === 1 ? 'flex' : 'none'}}>
          <div style={styles.sectionBlock}>
            <h3 style={styles.sectionHeader}>Parent / Guardian Details</h3>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>First Name</label><input type="text" name="parent_first_name" required={step===1} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Last Name</label><input type="text" name="parent_last_name" required={step===1} style={styles.input} />
              </div>
            </div>
            <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address</label><input type="email" name="parent_email" required={step===1} style={styles.input} />
            </div>
          </div>

          <div style={styles.sectionBlock}>
            <h3 style={styles.sectionHeader}>Youth Details</h3>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>First Name</label><input type="text" name="youth_first_name" required={step===1} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Last Name</label><input type="text" name="youth_last_name" required={step===1} style={styles.input} />
              </div>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{marginTop: '16px'}}>
            {loading ? "Aligning Records..." : "Continue to Checkout"}
          </button>
        </div>

        {step === 2 && (
          <div style={styles.stage}>
            <p style={{marginBottom: '16px', fontSize: '0.95rem', color: '#475569', lineHeight: '1.5'}}>
              Our backend OS indicates we do not have a valid Global Liability Waiver on file for your child this academic year. 
              <strong> You must digitally sign below to completely release liability before checking out.</strong>
            </p>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Type your Full Legal Name to authorize via E-Signature:</label>
              <input type="text" name="waiver_signature" required={step===2} style={{...styles.input, backgroundColor: 'var(--color-surface-hover)', fontFamily: 'monospace', borderColor: 'var(--color-primary)', outline: '2px solid var(--color-primary-light)'}} placeholder="e.g. Jane Doe" />
            </div>
            <button type="submit" disabled={loading} className="btn btn-secondary">
              {loading ? "Processing..." : "Sign globally & Complete Registration"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

const styles = {
  card: { padding: '40px', border: 'none' },
  successCard: { backgroundColor: 'var(--color-primary-light)', padding: '48px 40px', border: 'none', textAlign: 'center' },
  formSpace: { display: 'flex', flexDirection: 'column' },
  stage: { flexDirection: 'column', gap: '32px' },
  sectionBlock: { display: 'flex', flexDirection: 'column', gap: '16px' },
  sectionHeader: { fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em', fontSize: '1.4rem', color: 'var(--color-text-muted)', borderBottom: '2px solid var(--color-border)', paddingBottom: '8px'},
  row: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  inputGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '150px' },
  label: { fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--color-text-main)' },
  input: { padding: '14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1.05rem', fontFamily: 'var(--font-body)', outline: 'none', transition: 'var(--transition-smooth)' },
};
