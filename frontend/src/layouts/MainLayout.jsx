import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/electrostock.css';

function NavIcon({ name }) {
  const props = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style: { flexShrink: 0 },
  };

  switch (name) {
    case 'dashboard':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      );
    case 'box':
      return (
        <svg {...props}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case 'tag':
      return (
        <svg {...props}>
          <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
          <path d="M7 7h.01" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...props}>
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'in':
      return (
        <svg {...props}>
          <path d="M12 3v12" />
          <path d="m8 11 4 4 4-4" />
          <path d="M3 17v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" />
        </svg>
      );
    case 'out':
      return (
        <svg {...props}>
          <path d="M12 15V3" />
          <path d="m8 7 4-4 4 4" />
          <path d="M3 17v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case 'history':
      return (
        <svg {...props}>
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l4 2" />
        </svg>
      );
    case 'report':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M20 21a8 8 0 1 0-16 0" />
        </svg>
      );
  }
}

const ADMIN_GROUPS = [
  {
    group: 'Utama',
    items: [{ label: 'Dashboard', to: '/admin/dashboard', icon: 'dashboard' }],
  },
  {
    group: 'Master Data',
    items: [
      { label: 'Data Barang', to: '/admin/barang', icon: 'box' },
      { label: 'Kategori Barang', to: '/admin/kategori', icon: 'tag' },
      { label: 'Data Supplier', to: '/admin/supplier', icon: 'truck' },
      { label: 'Data Pengguna', to: '/admin/pengguna', icon: 'users' },
    ],
  },
  {
    group: 'Mutasi & Stok',
    items: [
      { label: 'Barang Masuk', to: '/admin/barang-masuk', icon: 'in' },
      { label: 'Barang Keluar', to: '/admin/barang-keluar', icon: 'out' },
      { label: 'Stok Barang', to: '/admin/stok', icon: 'alert' },
      { label: 'Riwayat Transaksi', to: '/admin/riwayat', icon: 'history' },
    ],
  },
  {
    group: 'Laporan & Akun',
    items: [
      { label: 'Laporan', to: '/admin/laporan', icon: 'report' },
      { label: 'Profil Akun', to: '/admin/profil', icon: 'user' },
    ],
  },
];

const PETUGAS_GROUPS = [
  {
    group: 'Utama',
    items: [{ label: 'Dashboard', to: '/petugas/dashboard', icon: 'dashboard' }],
  },
  {
    group: 'Referensi',
    items: [
      { label: 'Data Barang', to: '/petugas/barang', icon: 'box' },
      { label: 'Data Supplier', to: '/petugas/supplier', icon: 'truck' },
    ],
  },
  {
    group: 'Operasional Gudang',
    items: [
      { label: 'Barang Masuk', to: '/petugas/barang-masuk', icon: 'in' },
      { label: 'Barang Keluar', to: '/petugas/barang-keluar', icon: 'out' },
      { label: 'Stok Barang', to: '/petugas/stok', icon: 'alert' },
      { label: 'Riwayat Transaksi', to: '/petugas/riwayat', icon: 'history' },
    ],
  },
  {
    group: 'Akun',
    items: [{ label: 'Profil Akun', to: '/petugas/profil', icon: 'user' }],
  },
];

export default function MainLayout({
  breadcrumb,
  title,
  description,
  lowStockItems = [],
  alertModalOpen = false,
  onOpenAlertModal,
  onCloseAlertModal,
  children,
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [internalModal, setInternalModal] = useState(false);

  const isAdmin = user?.role === 'admin';
  const menuGroups = isAdmin ? ADMIN_GROUPS : PETUGAS_GROUPS;
  const rolePrefix = isAdmin ? '/admin' : '/petugas';
  const isModalVisible = onOpenAlertModal ? alertModalOpen : internalModal;

  const openModal = () => {
    if (onOpenAlertModal) onOpenAlertModal();
    else setInternalModal(true);
  };

  const closeModal = () => {
    if (onCloseAlertModal) onCloseAlertModal();
    else setInternalModal(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="es-layout">
      {/* Sidebar Kiri Penuh */}
      <aside className="es-sidebar">
        <div className="es-sidebar-brand">
          <div className="es-brand-mark">ES</div>
          <div>
            <p className="es-brand-name">ElectroStock</p>
            <p className="es-brand-sub">Gudang Elektronik</p>
          </div>
        </div>

        <div className="es-nav-scroll">
          {menuGroups.map((section) => (
            <div key={section.group}>
              <p className="es-nav-group-label">{section.group}</p>
              <nav className="es-nav-list">
                {section.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `es-nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    <NavIcon name={item.icon} />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="es-sidebar-user">
          <div className="es-user-meta">
            <p className="es-user-name">{user?.name}</p>
            <p className="es-user-role">
              {isAdmin ? 'Administrator' : 'Petugas Gudang'} · {user?.nip || '-'}
            </p>
          </div>
          <span className="es-status-dot" title="Sistem Terhubung ke MySQL" />
        </div>
      </aside>

      {/* Topbar + Konten Utama */}
      <div className="es-content-wrap">
        <header className="es-topbar">
          <div className="es-breadcrumb">
            <span>ElectroStock</span>
            <span>/</span>
            <strong>{breadcrumb}</strong>
          </div>

          <div className="es-topbar-actions">
            <button
              type="button"
              className="es-btn es-btn-alert"
              onClick={openModal}
            >
              Alert Stok ({lowStockItems.length})
            </button>
            <button
              type="button"
              className="es-btn"
              onClick={() => navigate(`${rolePrefix}/profil`)}
            >
              Profil
            </button>
            <button type="button" className="es-btn" onClick={handleLogout}>
              Keluar
            </button>
          </div>
        </header>

        <main className="es-main">
          <div className="es-page-header">
            <div>
              <h1 className="es-page-title">{title}</h1>
              <p className="es-page-desc">{description}</p>
            </div>
            <span className="es-role-chip">
              {isAdmin ? 'Admin Gudang' : 'Petugas Gudang'}
            </span>
          </div>

          {children}
        </main>
      </div>

      {/* Modal Peringatan Stok Menipis */}
      {isModalVisible && (
        <div className="es-modal-backdrop" onClick={closeModal}>
          <div className="es-modal" onClick={(e) => e.stopPropagation()}>
            <div className="es-modal-head">
              <strong style={{ fontSize: 16 }}>Peringatan Stok Barang Menipis</strong>
              <button type="button" className="es-btn" onClick={closeModal}>
                Tutup
              </button>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
              Daftar barang elektronik yang stok fisiknya mencapai atau berada di bawah batas minimum:
            </p>

            <table className="es-table">
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama Barang</th>
                  <th>Sisa Stok</th>
                  <th>Batas Min</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {lowStockItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: '#64748b' }}>
                      Semua stok barang dalam kondisi aman.
                    </td>
                  </tr>
                ) : (
                  lowStockItems.map((item) => (
                    <tr key={item.id}>
                      <td className="mono">{item.sku}</td>
                      <td>
                        <strong>{item.name}</strong>
                      </td>
                      <td className="mono">
                        {item.stock} {item.unit}
                      </td>
                      <td className="mono">
                        {item.min_stock} {item.unit}
                      </td>
                      <td>
                        <span className="es-status-tag">{item.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 8,
                marginTop: 18,
              }}
            >
              <button type="button" className="es-btn" onClick={closeModal}>
                Batal
              </button>
              <button
                type="button"
                className="es-btn es-btn-primary"
                onClick={() => {
                  closeModal();
                  navigate(`${rolePrefix}/stok`);
                }}
              >
                Buka Halaman Stok
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}