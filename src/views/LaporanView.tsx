import React, { useMemo, useState } from 'react';
import { Download, Printer, FileCheck2 } from 'lucide-react';
import { ContentItem } from '../types/humaspace';
import { formatTanggalId } from '../components/UiHelpers';

interface LaporanViewProps {
  contents: ContentItem[];
}

export const LaporanView: React.FC<LaporanViewProps> = ({ contents }) => {
  const [period, setPeriod] = useState<'all' | '2026-10' | '2026-11' | '2026-12'>('all');

  const scoped = useMemo(() => {
    if (period === 'all') return contents;
    return contents.filter((c) => c.scheduledDate.startsWith(period));
  }, [contents, period]);

  const summary = useMemo(() => {
    const total = scoped.length;
    const published = scoped.filter((c) => c.status === 'Dipublikasikan').length;
    const ready = scoped.filter((c) => c.status === 'Terjadwal' || c.status === 'Disetujui').length;
    const pending = scoped.filter((c) => c.status === 'Menunggu' || c.status === 'Revisi').length;
    const reach = scoped.reduce((a, b) => a + b.reach, 0);
    const engagement = scoped.reduce((a, b) => a + b.engagement, 0);
    return { total, published, ready, pending, reach, engagement };
  }, [scoped]);

  const handleExportCsv = () => {
    const headers = ['ID', 'Judul', 'Platform', 'Format', 'Tanggal', 'Jam', 'Penulis', 'Status', 'Jangkauan', 'Interaksi'];
    const rows = scoped.map((c) => [
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      c.platform,
      c.format,
      c.scheduledDate,
      c.scheduledTime,
      `"${c.authorName}"`,
      c.status,
      String(c.reach),
      String(c.engagement),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-humaspace-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <section className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: 'all', label: 'Triwulan IV (Okt–Des 2026)' },
            { key: '2026-10', label: 'Oktober 2026' },
            { key: '2026-11', label: 'November 2026' },
            { key: '2026-12', label: 'Desember 2026' },
          ].map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setPeriod(p.key as typeof period)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                period === p.key
                  ? 'humas-primary-btn text-white'
                  : 'bg-white/80 text-slate-700 hover:bg-indigo-50 border border-indigo-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-900 bg-white/90 hover:bg-indigo-50 border border-indigo-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Unduh CSV</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="humas-primary-btn px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Laporan</span>
          </button>
        </div>
      </section>

      {/* Printable Report Sheet */}
      <section className="humas-glass rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-indigo-100">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/logo_humaspace_mark.png"
              alt="Logo Resmi HUMASPACE"
              className="w-12 h-12 object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(91,61,245,0.22)]"
              draggable={false}
            />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Laporan Evaluasi Kinerja Komunikasi Publik
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                HUMASPACE · Periode {period === 'all' ? 'Oktober – Desember 2026' : period}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg self-start">
            <FileCheck2 className="w-4 h-4" />
            <span>Dokumen Terverifikasi</span>
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white/85 border border-indigo-100">
            <p className="text-xs text-slate-500">Total Agenda Konten</p>
            <p className="text-2xl font-bold text-slate-900 font-mono-nums mt-1">{summary.total}</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/85 border border-indigo-100">
            <p className="text-xs text-slate-500">Telah Dipublikasikan</p>
            <p className="text-2xl font-bold text-emerald-700 font-mono-nums mt-1">
              {summary.published}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/85 border border-indigo-100">
            <p className="text-xs text-slate-500">Siap Tayang / Terjadwal</p>
            <p className="text-2xl font-bold text-blue-700 font-mono-nums mt-1">{summary.ready}</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/85 border border-indigo-100">
            <p className="text-xs text-slate-500">Total Jangkauan</p>
            <p className="text-2xl font-bold text-violet-700 font-mono-nums mt-1">
              {summary.reach.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        {/* Target Realization */}
        <div className="p-5 rounded-2xl bg-white/80 border border-indigo-100 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Ringkasan Realisasi &amp; Rekomendasi</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Sepanjang periode evaluasi, kanal video pendek (TikTok &amp; Instagram Reels) mencatat rata-rata interaksi tertinggi sebesar{' '}
            <span className="font-semibold text-slate-900">10,8%</span>. Disarankan mempertahankan jadwal publikasi rutin pagi (08.00 WIB) untuk konten peringatan hari besar nasional serta mempercepat proses persetujuan H-3 sebelum jadwal rilis Desember 2026.
          </p>
        </div>

        {/* Summary Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-indigo-100 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Tanggal</th>
                <th className="py-3 px-4">Judul Kampanye</th>
                <th className="py-3 px-4">Platform</th>
                <th className="py-3 px-4">Penulis</th>
                <th className="py-3 pl-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-100/80">
              {scoped.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 pr-4 font-mono-nums text-xs text-slate-600 whitespace-nowrap">
                    {formatTanggalId(c.scheduledDate)}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-900">{c.title}</td>
                  <td className="py-3 px-4 text-slate-700">{c.platform}</td>
                  <td className="py-3 px-4 text-slate-600">{c.authorName}</td>
                  <td className="py-3 pl-4 text-right font-medium text-indigo-800">{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
