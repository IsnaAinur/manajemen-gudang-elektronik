import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal terhubung ke server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>ELECTROSTOCK WEB</div>
        <h1 style={styles.title}>Masuk Sistem Gudang</h1>
        <p style={styles.subtitle}>
          PT. ElectroStock Indonesia Jaya — Manajemen Persediaan Elektronik
        </p>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label htmlFor="email" style={styles.label}>
              Email Login
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="contoh: budi.admin@electrostock.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="password" style={styles.label}>
              Kata Sandi
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              placeholder="Minimal 8 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <button type="submit" disabled={submitting} style={styles.button}>
            {submitting ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '16px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#ffffff',
    border: '2px solid #1f2937',
    borderRadius: '8px',
    padding: '28px',
    boxShadow: '4px 4px 0 #1f2937',
  },
  badge: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    padding: '4px 8px',
    border: '1px solid #1f2937',
    borderRadius: '4px',
    marginBottom: '12px',
  },
  title: {
    margin: '0 0 6px',
    fontSize: '22px',
    color: '#111827',
  },
  subtitle: {
    margin: '0 0 20px',
    fontSize: '13px',
    color: '#4b5563',
    lineHeight: 1.4,
  },
  errorBox: {
    backgroundColor: '#fef2f2',
    border: '1px solid #b91c1c',
    color: '#991b1b',
    padding: '10px 12px',
    borderRadius: '6px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#111827',
  },
  input: {
    padding: '10px 12px',
    border: '1.5px solid #374151',
    borderRadius: '6px',
    fontSize: '14px',
    outline: 'none',
  },
  button: {
    marginTop: '6px',
    padding: '11px',
    backgroundColor: '#111827',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
  },
};