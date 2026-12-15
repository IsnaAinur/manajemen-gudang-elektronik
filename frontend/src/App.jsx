
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Memeriksa sesi login...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function DashboardSementara() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 32 }}>
      <h2>Berhasil Login ke ElectroStock</h2>
      <p>Nama: {user.name}</p>
      <p>Role: {user.role}</p>
      <p>Email: {user.email}</p>
      <p>NIP: {user.nip || '-'}</p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardSementara />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}