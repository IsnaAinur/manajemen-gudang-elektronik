import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/electrostock.css';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const getHomePath = (role) =>
    role === 'admin' ? '/admin/dashboard' : '/petugas/dashboard';

  if (user) {
    return <Navigate to={getHomePath(user.role)} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const loggedUser = await login(email, password);
      navigate(getHomePath(loggedUser.role), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal terhubung ke server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="es-login-page">
      <div className="es-login-card">
        <div className="es-login-brand">
          <div className="es-brand-mark">ES</div>
          <div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>ElectroStock</p>
            <p style={{ margin: 0, fontSize: 11.5, color: '#64748b' }}>
              PT. ElectroStock Indonesia Jaya
            </p>
          </div>
        </div>

        <h1 className="es-login-title">Masuk Sistem Gudang</h1>
        <p className="es-login-sub">
          Gunakan email dan kata sandi akun Anda untuk mengakses persediaan gudang.
        </p>

        {error && <div className="es-error-box">{error}</div>}

        <form onSubmit={handleSubmit} className="es-form">
          <div className="es-field">
            <label htmlFor="email" className="es-label">
              Email Login
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="contoh: budi.admin@electrostock.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="es-input"
            />
          </div>

          <div className="es-field">
            <label htmlFor="password" className="es-label">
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
              className="es-input"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="es-btn es-btn-primary"
            style={{ justifyContent: 'center', padding: '11px 16px', marginTop: 4 }}
          >
            {submitting ? 'Memproses...' : 'Masuk ke Sistem'}
          </button>
        </form>
      </div>
    </div>
  );
}