import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [alertModalOpen, setAlertModalOpen] = useState(false);

  const isAdmin = user?.role === 'admin';
  const rolePrefix = isAdmin ? '/admin' : '/petugas';

  useEffect(() => {
    let active = true;

    client
      .get('/dashboard')
      .then((res) => {
        if (active) setData(res.data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Gagal memuat data dashboard.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const summary = data?.summary || {
    total_items: 0,
    new_items_this_month: 0,
    total_categories: 0,
    low_stock_count: 0,
    incoming_this_month: 0,
    incoming_suppliers_count: 0,
    outgoing_this_month: 0,
    outgoing_destinations_count: 0,
  };

  const weeklyChart = data?.weekly_chart || [];
  const maxChartVal = Math.max(
    1,
    ...weeklyChart.flatMap((w) => [w.incoming, w.outgoing])
  );

  const pillClass = (tag) => {
    if (tag === 'INBOUND') return 'es-pill inbound';
    if (tag === 'OUTBOUND') return 'es-pill outbound';
    return 'es-pill alert';
  };

  const pillText = (tag) => {
    if (tag === 'INBOUND') return 'MASUK';
    if (tag === 'OUTBOUND') return 'KELUAR';
    return 'ALERT';
  };

  return (
    <MainLayout
      breadcrumb="Dashboard"
      title="Dashboard Persediaan"
      description="Ringkasan kuantitas barang, arus mutasi masuk/keluar, dan pemantauan stok kritis."
      lowStockItems={data?.low_stock_items || []}
      alertModalOpen={alertModalOpen}
      onOpenAlertModal={() => setAlertModalOpen(true)}
      onCloseAlertModal={() => setAlertModalOpen(false)}
    >
      {loading && (
        <div className="es-panel" style={{ fontSize: 13.5, color: '#64748b' }}>
          Memuat ringkasan gudang...
        </div>
      )}

      {error && <div className="es-error-box">{error}</div>}

      {!loading && !error && (
        <>
          {/* 4 Kartu Ringkasan */}
          <section className="es-kpi-grid">
            <div className="es-kpi-card">
              <div className="es-kpi-top">
                <span className="es-kpi-label">Total Data Barang</span>
                <span className="es-kpi-icon mono">SKU</span>
              </div>
              <div className="es-kpi-value-row">
                <span className="es-kpi-value mono">{summary.total_items}</span>
                <span className="es-kpi-unit">SKU</span>
              </div>
              <div className="es-kpi-foot">
                +{summary.new_items_this_month} item baru bulan ini
              </div>
            </div>

            {isAdmin ? (
              <div className="es-kpi-card">
                <div className="es-kpi-top">
                  <span className="es-kpi-label">Total Kategori</span>
                  <span className="es-kpi-icon mono">KAT</span>
                </div>
                <div className="es-kpi-value-row">
                  <span className="es-kpi-value mono">{summary.total_categories}</span>
                  <span className="es-kpi-unit">Kategori</span>
                </div>
                <div className="es-kpi-foot">Klasifikasi produk gudang</div>
              </div>
            ) : (
              <div className="es-kpi-card">
                <div className="es-kpi-top">
                  <span className="es-kpi-label">Stok Menipis</span>
                  <span className="es-kpi-icon warn mono">!</span>
                </div>
                <div className="es-kpi-value-row">
                  <span className="es-kpi-value mono">{summary.low_stock_count}</span>
                  <span className="es-kpi-unit">Item</span>
                </div>
                <button
                  type="button"
                  className="es-kpi-link"
                  onClick={() => setAlertModalOpen(true)}
                >
                  Lihat detail alert →
                </button>
              </div>
            )}

            <div className="es-kpi-card">
              <div className="es-kpi-top">
                <span className="es-kpi-label">Barang Masuk (Bulan Ini)</span>
                <span className="es-kpi-icon mono">IN</span>
              </div>
              <div className="es-kpi-value-row">
                <span className="es-kpi-value mono">{summary.incoming_this_month}</span>
                <span className="es-kpi-unit">Unit</span>
              </div>
              <div className="es-kpi-foot">
                Dari {summary.incoming_suppliers_count} supplier
              </div>
            </div>

            <div className="es-kpi-card">
              <div className="es-kpi-top">
                <span className="es-kpi-label">Barang Keluar (Bulan Ini)</span>
                <span className="es-kpi-icon mono">OUT</span>
              </div>
              <div className="es-kpi-value-row">
                <span className="es-kpi-value mono">{summary.outgoing_this_month}</span>
                <span className="es-kpi-unit">Unit</span>
              </div>
              <div className="es-kpi-foot">
                Ke {summary.outgoing_destinations_count} titik tujuan
              </div>
            </div>
          </section>

          {/* Grafik Arus Barang + Aktivitas Terbaru */}
          <section className="es-dashboard-grid">
            <div className="es-panel">
              <div className="es-panel-head">
                <h2 className="es-panel-title">Arus Barang Masuk vs Keluar</h2>
                <span className="es-panel-meta">4 Minggu Terakhir</span>
              </div>

              <div className="es-chart-area">
                {weeklyChart.map((week) => {
                  const inHeight = Math.round((week.incoming / maxChartVal) * 136);
                  const outHeight = Math.round((week.outgoing / maxChartVal) * 136);
                  return (
                    <div className="es-chart-group" key={week.label}>
                      <div className="es-bars-pair">
                        <div className="es-bar-col">
                          <span className="es-bar-val mono">{week.incoming}</span>
                          <div
                            className="es-bar es-bar-in"
                            style={{ height: `${Math.max(4, inHeight)}px` }}
                            title={`Masuk (${week.period}): ${week.incoming}`}
                          />
                        </div>
                        <div className="es-bar-col">
                          <span className="es-bar-val mono">{week.outgoing}</span>
                          <div
                            className="es-bar es-bar-out"
                            style={{ height: `${Math.max(4, outHeight)}px` }}
                            title={`Keluar (${week.period}): ${week.outgoing}`}
                          />
                        </div>
                      </div>
                      <span className="es-chart-xlabel mono">{week.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="es-chart-legend">
                <span className="es-legend-item">
                  <i className="es-swatch" style={{ background: '#2563eb' }} />
                  Barang Masuk
                </span>
                <span className="es-legend-item">
                  <i className="es-swatch" style={{ background: '#94a3b8' }} />
                  Barang Keluar
                </span>
              </div>
            </div>

            <div className="es-panel">
              <div className="es-panel-head">
                <h2 className="es-panel-title">Aktivitas Gudang Terbaru</h2>
                <span className="es-panel-meta">Audit Feed</span>
              </div>

              <div className="es-activity-list">
                {(data?.recent_activities || []).length === 0 ? (
                  <p style={{ fontSize: 13, color: '#64748b' }}>
                    Belum ada aktivitas tercatat.
                  </p>
                ) : (
                  data.recent_activities.map((act, idx) => (
                    <div className="es-activity-item" key={idx}>
                      <span className={pillClass(act.tag)}>{pillText(act.tag)}</span>
                      <div>
                        <p className="es-activity-title">{act.title}</p>
                        <div className="es-activity-meta">{act.meta}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                <button
                  type="button"
                  className="es-btn"
                  onClick={() => navigate(`${rolePrefix}/riwayat`)}
                >
                  Buka Seluruh Log →
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </MainLayout>
  );
}