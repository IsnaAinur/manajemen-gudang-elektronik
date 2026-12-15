import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';

function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div style={{ padding: 24 }}>Memeriksa sesi login...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const home = user.role === 'admin' ? '/admin/dashboard' : '/petugas/dashboard';
    return <Navigate to={home} replace />;
  }

  return children;
}

function RoleHomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ padding: 24 }}>Memuat...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return (
    <Navigate
      to={user.role === 'admin' ? '/admin/dashboard' : '/petugas/dashboard'}
      replace
    />
  );
}

function ModulePlaceholder({ title }) {
  const { user } = useAuth();
  const prefix = user?.role === 'admin' ? 'ADMIN' : 'PETUGAS';

  return (
    <MainLayout
      breadcrumb={`HOME / ${prefix} / ${title.toUpperCase()}`}
      title={title}
      description="Modul ini siap dikembangkan pada tahap berikutnya."
    >
      <div
        style={{
          border: '1.5px dashed #9ca3af',
          padding: 24,
          borderRadius: 4,
          fontSize: 13,
          color: '#4b5563',
        }}
      >
        Halaman <strong>{title}</strong> belum diisi modul CRUD-nya.
      </div>
    </MainLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          {/* Rute Khusus Admin */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/barang" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Master Data Barang" /></ProtectedRoute>} />
          <Route path="/admin/kategori" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Kategori Barang" /></ProtectedRoute>} />
          <Route path="/admin/supplier" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Data Supplier" /></ProtectedRoute>} />
          <Route path="/admin/pengguna" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Manajemen Akun Pengguna" /></ProtectedRoute>} />
          <Route path="/admin/barang-masuk" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Data Barang Masuk (Read)" /></ProtectedRoute>} />
          <Route path="/admin/barang-keluar" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Data Barang Keluar (Read)" /></ProtectedRoute>} />
          <Route path="/admin/stok" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Monitoring Stok Barang" /></ProtectedRoute>} />
          <Route path="/admin/riwayat" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Riwayat Transaksi & Audit Log" /></ProtectedRoute>} />
          <Route path="/admin/laporan" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Laporan & Cetak PDF" /></ProtectedRoute>} />
          <Route path="/admin/profil" element={<ProtectedRoute allowedRoles={['admin']}><ModulePlaceholder title="Profil Admin" /></ProtectedRoute>} />

          {/* Rute Khusus Petugas */}
          <Route
            path="/petugas/dashboard"
            element={
              <ProtectedRoute allowedRoles={['petugas']}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/petugas/barang" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Data Barang (Read)" /></ProtectedRoute>} />
          <Route path="/petugas/supplier" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Data Supplier (Kontak)" /></ProtectedRoute>} />
          <Route path="/petugas/barang-masuk" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Barang Masuk (CRU/Batal)" /></ProtectedRoute>} />
          <Route path="/petugas/barang-keluar" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Barang Keluar (CRU/Batal)" /></ProtectedRoute>} />
          <Route path="/petugas/stok" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Monitoring Stok Barang" /></ProtectedRoute>} />
          <Route path="/petugas/riwayat" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Riwayat Transaksi" /></ProtectedRoute>} />
          <Route path="/petugas/profil" element={<ProtectedRoute allowedRoles={['petugas']}><ModulePlaceholder title="Profil Petugas" /></ProtectedRoute>} />

          <Route path="*" element={<RoleHomeRedirect />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}