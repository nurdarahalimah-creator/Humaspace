import React, { useMemo, useState } from 'react';
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  TrendingUp,
  Layers,
  CalendarCheck,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { ActivityLog, ContentItem, MenuKey, Platform, TeamUser } from '../types/humaspace';
import { MONTHLY_TREND_Q4_2026 } from '../data/initialData';
import {
  CALENDAR_STATUS_STYLES,
  formatTanggalId,
  PLATFORM_COLORS,
  PlatformTag,
  StatusLabel,
  UserAvatar,
} from '../components/UiHelpers';

interface DashboardViewProps {
  currentUser: TeamUser;
  contents: ContentItem[];
  activities: ActivityLog[];
  onNavigate: (menu: MenuKey) => void;
  onSelectDateFromMiniCal: (dateStr: string) => void;
}

const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'Facebook', 'X', 'YouTube'];

const Q4_MONTHS = [
  { year: 2026, month: 9, label: 'Oktober 2026' },
  { year: 2026, month: 10, label: 'November 2026' },
  { year: 2026, month: 11, label: 'Desember 2026' },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  contents,
  activities,
  onNavigate,
  onSelectDateFromMiniCal,
}) => {
  const [miniMonthIdx, setMiniMonthIdx] = useState(1); // November 2026 default
  const [platformFilter, setPlatformFilter] = useState<Platform | 'Semua'>('Semua');

  const stats = useMemo(() => {
    const total = contents.length;
    const scheduled = contents.filter((c) => c.status === 'Terjadwal').length;
    const approved = contents.filter((c) => c.status === 'Disetujui').length;
    const pending = contents.filter((c) => c.status === 'Menunggu').length;
    const published = contents.filter((c) => c.status === 'Dipublikasikan').length;
    return { total, scheduled, approved, pending, published };
  }, [contents]);

  const platformBreakdown = useMemo(() => {
    const base = contents.length || 1;
    return PLATFORMS.map((p) => {
      const count = contents.filter((c) => c.platform === p).length;
      return {
        platform: p,
        count,
        pct: Math.round((count / base) * 1000) / 10,
        color: PLATFORM_COLORS[p],
      };
    }).sort((a, b) => b.count - a.count);
  }, [contents]);

  const filteredContents = useMemo(() => {
    if (platformFilter === 'Semua') return contents;
    return contents.filter((c) => c.platform === platformFilter);
  }, [contents, platformFilter]);

  const upcomingContents = useMemo(() => {
    return [...filteredContents]
      .filter((c) => c.scheduledDate >= '2026-11-22' || c.status !== 'Dipublikasikan')
      .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))
      .slice(0, 4);
  }, [filteredContents]);

  // Mini Calendar Builder for Oct-Dec 2026
  const miniCal = useMemo(() => {
    const { year, month, label } = Q4_MONTHS[miniMonthIdx];
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: { day: number | null; dateStr?: string; items: ContentItem[] }[] = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, items: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateStr = `${year}-${mm}-${dd}`;
      const items = contents.filter((c) => c.scheduledDate === dateStr);
      cells.push({ day: d, dateStr, items });
    }
    return { label, cells };
  }, [miniMonthIdx, contents]);

  // SVG Donut Calculations
  const donutSegments = useMemo(() => {
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    return platformBreakdown.map((item) => {
      const length = (item.pct / 100) * circumference;
      const seg = {
        ...item,
        dashArray: `${length} ${circumference - length}`,
        dashOffset: -offset,
      };
      offset += length;
      return seg;
    });
  }, [platformBreakdown]);

  return (
    <div className="space-y-5">
      {/* Row 1: Hero Welcome Banner + 4 KPI Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <section className="xl:col-span-6 humas-glass rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2 max-w-md">
              <p className="text-xs font-semibold text-violet-700">
                Ruang Kerja Kehumasan · Q4 2026
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 [text-wrap:balance]">
                Selamat datang, {currentUser.name}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kelola jadwal publikasi Oktober–Desember 2026, selesaikan antrean persetujuan, dan pantau kinerja komunikasi publik dalam satu dasbor terpadu.
              </p>
            </div>
            <div className="hidden sm:block shrink-0">
              <img
                src="/assets/aistudio/logo_humaspace_mark.png"
                alt="Logo Resmi HUMASPACE"
                className="w-16 h-16 object-contain drop-shadow-[0_10px_20px_rgba(91,61,245,0.25)]"
                draggable={false}
              />
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('buat-konten')}
              className="humas-primary-btn text-white text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Konten</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kalender')}
              className="text-sm font-semibold text-indigo-900 bg-white/85 hover:bg-indigo-50 border border-indigo-200/80 px-4 py-2.5 rounded-xl inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
            >
              <span>Buka Kalender Q4 2026</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 4 KPI Cards */}
        <section className="xl:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Total Konten</span>
              <Layers className="w-4 h-4 text-violet-600" />
            </div>
            <div className="pt-3">
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono-nums">
                {stats.total}
              </p>
              <p className="text-xs text-emerald-700 font-medium mt-1">
                {stats.published} sudah tayang
              </p>
            </div>
          </div>

          <div className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Terjadwal</span>
              <CalendarCheck className="w-4 h-4 text-blue-600" />
            </div>
            <div className="pt-3">
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono-nums">
                {stats.scheduled}
              </p>
              <p className="text-xs text-blue-700 font-medium mt-1">Siap rilis Q4</p>
            </div>
          </div>

          <div className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Disetujui</span>
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="pt-3">
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono-nums">
                {stats.approved}
              </p>
              <p className="text-xs text-indigo-700 font-medium mt-1">Lolos kurasi</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('persetujuan')}
            className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col justify-between text-left hover:border-violet-300 transition cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Menunggu</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="pt-3">
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono-nums">
                {stats.pending}
              </p>
              <p className="text-xs text-amber-700 font-medium mt-1">Perlu validasi</p>
            </div>
          </button>
        </section>
      </div>

      {/* Row 2: Trend Chart + Platform Distribution + Mini Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Tren Publikasi Konten Q4 2026 */}
        <section className="lg:col-span-5 humas-glass rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Tren Publikasi Konten</h3>
              <p className="text-xs text-slate-500">Oktober – Desember 2026</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 bg-violet-50 border border-violet-200/80 px-2.5 py-1 rounded-lg">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Q4 2026</span>
            </span>
          </div>

          <div className="w-full py-2">
            <svg viewBox="0 0 360 175" className="w-full h-44 overflow-visible" role="img" aria-label="Grafik Tren Publikasi Oktober hingga Desember 2026">
              <defs>
                <linearGradient id="humasAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6D4AFF" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[30, 65, 100, 135].map((y, idx) => (
                <g key={y}>
                  <line x1="36" y1={y} x2="340" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                  <text x="10" y={y + 4} className="fill-slate-400 text-[10px] font-mono-nums">
                    {20 - idx * 5}
                  </text>
                </g>
              ))}
              {/* Area under Target/Scheduled */}
              <polygon
                points="65,65 188,50 310,36 310,145 65,145"
                fill="url(#humasAreaGrad)"
              />
              {/* Target / Scheduled Line */}
              <polyline
                fill="none"
                stroke="#5B3DF5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="65,65 188,50 310,36"
              />
              {/* Published Line */}
              <polyline
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="65,78 188,68 310,88"
              />
              {/* Data points */}
              {MONTHLY_TREND_Q4_2026.map((m, i) => {
                const x = i === 0 ? 65 : i === 1 ? 188 : 310;
                const yTarget = i === 0 ? 65 : i === 1 ? 50 : 36;
                const yPub = i === 0 ? 78 : i === 1 ? 68 : 88;
                return (
                  <g key={m.short}>
                    <circle cx={x} cy={yTarget} r="5" fill="#5B3DF5" stroke="#fff" strokeWidth="2" />
                    <circle cx={x} cy={yPub} r="4.5" fill="#38BDF8" stroke="#fff" strokeWidth="2" />
                    <text x={x} y="164" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
                      {m.short} 2026
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-indigo-100 text-xs text-slate-600">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5B3DF5]" />
                <span>Target Terjadwal</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                <span>Sudah Tayang</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('monitoring')}
              className="font-semibold text-violet-700 hover:underline cursor-pointer"
            >
              Detail Analitik
            </button>
          </div>
        </section>

        {/* Distribusi Platform */}
        <section className="lg:col-span-4 humas-glass rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Distribusi Platform</h3>
              <p className="text-xs text-slate-500">Proporsi konten lintas kanal</p>
            </div>
            <select
              aria-label="Filter platform"
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as Platform | 'Semua')}
              className="text-xs font-medium text-slate-700 bg-white/90 border border-indigo-100 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-400"
            >
              <option value="Semua">Semua Platform</option>
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 my-auto">
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                <circle
                  cx="70"
                  cy="70"
                  r="52"
                  fill="none"
                  stroke="#EEF2FF"
                  strokeWidth="16"
                />
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.platform}
                    cx="70"
                    cy="70"
                    r="52"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="16"
                    strokeDasharray={seg.dashArray}
                    strokeDashoffset={seg.dashOffset}
                    strokeLinecap="butt"
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold text-slate-900 font-mono-nums">
                  {contents.length}
                </span>
                <span className="text-[11px] font-medium text-slate-500">Konten</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2.5">
              {platformBreakdown.map((item) => (
                <div key={item.platform} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-700 font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.platform}</span>
                  </span>
                  <span className="font-mono-nums font-semibold text-slate-900">
                    {item.pct.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mini Kalender Publikasi Oktober-Desember 2026 */}
        <section className="lg:col-span-3 humas-glass rounded-3xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Kalender Publikasi</h3>
              <button
                type="button"
                onClick={() => onNavigate('kalender')}
                className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
              >
                Perbesar
              </button>
            </div>

            <div className="flex items-center justify-between bg-white/80 border border-indigo-100 rounded-xl px-2.5 py-1.5 mb-3">
              <button
                type="button"
                disabled={miniMonthIdx === 0}
                onClick={() => setMiniMonthIdx((i) => Math.max(0, i - 1))}
                className="p-1 rounded-lg hover:bg-indigo-50 disabled:opacity-35 cursor-pointer"
                aria-label="Bulan sebelumnya"
              >
                <ChevronLeft className="w-4 h-4 text-slate-700" />
              </button>
              <span className="text-xs font-bold text-slate-900">{miniCal.label}</span>
              <button
                type="button"
                disabled={miniMonthIdx === Q4_MONTHS.length - 1}
                onClick={() => setMiniMonthIdx((i) => Math.min(Q4_MONTHS.length - 1, i + 1))}
                className="p-1 rounded-lg hover:bg-indigo-50 disabled:opacity-35 cursor-pointer"
                aria-label="Bulan berikutnya"
              >
                <ChevronRight className="w-4 h-4 text-slate-700" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-400 mb-1">
              {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {miniCal.cells.map((cell, idx) => {
                if (!cell.day || !cell.dateStr) {
                  return <div key={`empty-${idx}`} className="h-7" />;
                }
                const hasItems = cell.items.length > 0;
                const isToday = cell.dateStr === '2026-11-22';
                const primaryStatus = cell.items[0]?.status;
                const statusCellStyle = primaryStatus
                  ? CALENDAR_STATUS_STYLES[primaryStatus].miniCell
                  : 'text-slate-700 hover:bg-white/80';

                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    onClick={() => onSelectDateFromMiniCal(cell.dateStr!)}
                    className={`h-7 rounded-lg text-[11px] font-mono-nums flex flex-col items-center justify-center transition cursor-pointer relative ${
                      isToday
                        ? 'bg-gradient-to-br from-violet-600 to-blue-600 text-white font-bold shadow-xs'
                        : hasItems
                          ? statusCellStyle
                          : 'text-slate-700 hover:bg-white/80'
                    }`}
                    title={
                      hasItems
                        ? `${cell.items.length} konten (${cell.items.map((i) => i.status).join(', ')}) · ${formatTanggalId(cell.dateStr)}`
                        : formatTanggalId(cell.dateStr)
                    }
                  >
                    <span>{cell.day}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-indigo-100 space-y-2 text-[10px] text-slate-600">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {(['Dipublikasikan', 'Terjadwal', 'Disetujui', 'Menunggu', 'Revisi'] as const).map(
                (st) => (
                  <span key={st} className="inline-flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${CALENDAR_STATUS_STYLES[st].dot}`} />
                    <span>{st}</span>
                  </span>
                )
              )}
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>22 Nov 2026 (Hari ini)</span>
              <span className="font-medium text-indigo-700">Okt–Des 2026</span>
            </div>
          </div>
        </section>
      </div>

      {/* Row 3: Konten Terdekat & Aktivitas Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-6 humas-glass rounded-3xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900">Konten Terdekat</h3>
            <button
              type="button"
              onClick={() => onNavigate('publikasi')}
              className="text-xs font-semibold text-violet-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-indigo-100/80">
            {upcomingContents.map((item) => (
              <div
                key={item.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 truncate">{item.title}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                    <PlatformTag platform={item.platform} />
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-nums">
                      {formatTanggalId(item.scheduledDate)} · {item.scheduledTime} WIB
                    </span>
                  </div>
                </div>
                <StatusLabel status={item.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 humas-glass rounded-3xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900">Aktivitas Terbaru</h3>
            <button
              type="button"
              onClick={() => onNavigate('aktivitas')}
              className="text-xs font-semibold text-violet-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-indigo-100/80">
            {activities.slice(0, 4).map((act) => (
              <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                <UserAvatar name={act.actorName} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">{act.actorName}</span>{' '}
                    {act.action}{' '}
                    <span className="font-medium text-indigo-900">“{act.target}”</span>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{act.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
