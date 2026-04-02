"use client";
import React, { useState } from 'react';
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError("Invalid email or password.");
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>LEADER CONSOLE</h1>
          <p style={styles.subtitle}>Welcome back. Ready to serve?</p>
        </div>
        
        {error && <div style={styles.errorBanner}>{error}</div>}
        
        <form style={styles.form} onSubmit={handleLogin}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input 
              type="email" 
              style={styles.input} 
              placeholder="leader@ministry.org" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              style={styles.input} 
              placeholder="••••••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={styles.loginBtn} disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        <div style={styles.footer}>
          <p style={styles.footerText}>
            Need an account? Talk to the Ministry Admin.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh',
    padding: '24px',
    backgroundColor: 'var(--color-bg)',
  },
  card: {
    backgroundColor: 'var(--color-surface)',
    padding: '48px',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-subtle)',
    maxWidth: '450px',
    width: '100%',
    borderTop: '6px solid var(--color-primary)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  title: {
    fontSize: '2.5rem',
    color: 'var(--color-primary-dark)',
  },
  subtitle: {
    color: 'var(--color-text-muted)',
    fontSize: '1.1rem',
  },
  errorBanner: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    padding: '12px',
    borderRadius: 'var(--radius-sm)',
    marginBottom: '24px',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.2rem',
    color: 'var(--color-text-main)',
    letterSpacing: '0.05em',
  },
  input: {
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border)',
    fontSize: '1rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
  },
  loginBtn: {
    width: '100%',
    padding: '16px',
    fontSize: '1.5rem',
    marginTop: '16px',
  },
  footer: {
    marginTop: '32px',
    textAlign: 'center',
    borderTop: '1px solid var(--color-border)',
    paddingTop: '24px',
  },
  footerText: {
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)',
    margin: 0,
  }
};
