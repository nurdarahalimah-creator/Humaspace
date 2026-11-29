import React, { useMemo, useState } from 'react';
import { CalendarPlus, Clock, Edit3, Check } from 'lucide-react';
import { ContentItem, ContentStatus, Platform } from '../types/humaspace';
import {
  CALENDAR_STATUS_STYLES,
  formatTanggalId,
  PlatformTag,
  StatusLabel,
} from '../components/UiHelpers';

interface KalenderViewProps {
  contents: ContentItem[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onReschedule: (id: string, newDate: string, newTime: string) => void;
  onCreateOnDate: (date: string) => void;
}

const Q4_TABS = [
  { key: '2026-10', year: 2026, month: 9, label: 'Oktober 2026' },
  { key: '2026-11', year: 2026, month: 10, label: 'November 2026' },
  { key: '2026-12', year: 2026, month: 11, label: 'Desember 2026' },
];

const PLATFORMS: (Platform | 'Semua')[] = ['Semua', 'Instagram', 'TikTok', 'Facebook', 'X', 'YouTube'];
const STATUSES: (ContentStatus | 'Semua')[] = [
  'Semua',
  'Terjadwal',
  'Disetujui',
  'Menunggu',
  'Dipublikasikan',
  'Revisi',
];

export const KalenderView: React.FC<KalenderViewProps> = ({
  contents,
  selectedDate,
  onSelectDate,
  onReschedule,
  onCreateOnDate,
}) => {
  const initialTab = selectedDate.startsWith('2026-10')
    ? 0
    : selectedDate.startsWith('2026-12')
      ? 2
      : 1;

  const [monthIdx, setMonthIdx] = useState(initialTab);
  const [platformFilter, setPlatformFilter] = useState<Platform | 'Semua'>('Semua');
  const [statusFilter, setStatusFilter] = useState<ContentStatus | 'Semua'>('Semua');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');

  const activeMonth = Q4_TABS[monthIdx];

  const filteredContents = useMemo(() => {
    return contents.filter((c) => {
      if (platformFilter !== 'Semua' && c.platform !== platformFilter) return false;
      if (statusFilter !== 'Semua' && c.status !== statusFilter) return false;
      return true;
    });
  }, [contents, platformFilter, statusFilter]);

  const calendarCells = useMemo(() => {
    const { year, month } = activeMonth;
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: { day: number | null; dateStr?: string; items: ContentItem[] }[] = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, items: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateStr = `${year}-${mm}-${dd}`;
      const items = filteredContents
        .filter((c) => c.scheduledDate === dateStr)
        .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
      cells.push({ day: d, dateStr, items });
    }
    return cells;
  }, [activeMonth, filteredContents]);

  const selectedDayItems = useMemo(() => {
    return filteredContents
      .filter((c) => c.scheduledDate === selectedDate)
      .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
  }, [filteredContents, selectedDate]);

  const monthSummaryCount = useMemo(() => {
    return filteredContents.filter((c) => c.scheduledDate.startsWith(activeMonth.key)).length;
  }, [filteredContents, activeMonth]);

  const startEdit = (item: ContentItem) => {
    setEditingId(item.id);
    setEditDate(item.scheduledDate);
    setEditTime(item.scheduledTime);
  };

  const saveEdit = (id: string) => {
    if (editDate && editTime) {
      onReschedule(id, editDate, editTime);
    }
    setEditingId(null);
  };

  return (
    <div className="space-y-5">
      {/* Top Filter Toolbar */}
      <section className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {Q4_TABS.map((t, idx) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setMonthIdx(idx);
                onSelectDate(`${t.key}-01`);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                monthIdx === idx
                  ? 'humas-primary-btn text-white'
                  : 'bg-white/80 text-slate-700 hover:bg-indigo-50 border border-indigo-100'
              }`}
            >
              {t.label}
            </button>
          ))}
          <span className="text-xs text-slate-500 ml-1 font-mono-nums">
            {monthSummaryCount} agenda
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter platform kalender"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as Platform | 'Semua')}
            className="text-xs font-medium text-slate-700 bg-white/90 border border-indigo-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400"
          >
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>
                Platform: {p}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter status kalender"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ContentStatus | 'Semua')}
            className="text-xs font-medium text-slate-700 bg-white/90 border border-indigo-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onCreateOnDate(selectedDate)}
            className="humas-primary-btn text-white text-xs font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Jadwalkan Konten</span>
          </button>
        </div>
      </section>

      {/* Main Calendar Grid + Right Day Detail Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-8 humas-glass rounded-3xl p-4 sm:p-6">
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500 pb-3 border-b border-indigo-100">
            {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map((d) => (
              <div key={d} className="truncate">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 pt-3">
            {calendarCells.map((cell, idx) => {
              if (!cell.day || !cell.dateStr) {
                return (
                  <div
                    key={`blank-${idx}`}
                    className="min-h-[82px] sm:min-h-[96px] rounded-xl bg-white/30"
                  />
                );
              }
              const isSelected = cell.dateStr === selectedDate;
              const isToday = cell.dateStr === '2026-11-22';

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => onSelectDate(cell.dateStr!)}
                  className={`min-h-[82px] sm:min-h-[96px] rounded-xl p-1.5 sm:p-2 text-left flex flex-col justify-between transition cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-50/95 border-violet-500 ring-2 ring-violet-400/30'
                      : 'bg-white/75 hover:bg-white border-indigo-100/80'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-xs font-mono-nums font-bold px-1.5 py-0.5 rounded-md ${
                        isToday
                          ? 'bg-violet-600 text-white'
                          : isSelected
                            ? 'text-violet-900'
                            : 'text-slate-700'
                      }`}
                    >
                      {cell.day}
                    </span>
                    {cell.items.length > 0 && (
                      <span className="text-[10px] font-mono-nums font-semibold text-indigo-700">
                        {cell.items.length}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 w-full mt-1">
                    {cell.items.slice(0, 2).map((item) => (
                      <div
                        key={item.id}
                        className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md truncate ${CALENDAR_STATUS_STYLES[item.status].chip}`}
                        title={`${item.status} · ${item.platform}: ${item.title}`}
                      >
                        {item.platform}: {item.title}
                      </div>
                    ))}
                    {cell.items.length > 2 && (
                      <p className="text-[10px] text-slate-500 font-medium px-1">
                        +{cell.items.length - 2} lainnya
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 mt-4 border-t border-indigo-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-600">
            <span className="font-semibold text-slate-700">Keterangan Status:</span>
            {(['Dipublikasikan', 'Terjadwal', 'Disetujui', 'Menunggu', 'Revisi', 'Draf'] as ContentStatus[]).map(
              (st) => (
                <span key={st} className="inline-flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${CALENDAR_STATUS_STYLES[st].dot}`} />
                  <span>{st}</span>
                </span>
              )
            )}
          </div>
        </section>

        {/* Right Side Inspector */}
        <aside className="xl:col-span-4 humas-glass rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
            <div>
              <p className="text-xs font-medium text-slate-500">Agenda Tanggal Terpilih</p>
              <h3 className="text-base font-bold text-slate-900 font-mono-nums">
                {formatTanggalId(selectedDate)}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onCreateOnDate(selectedDate)}
              className="text-xs font-semibold text-violet-700 hover:bg-violet-50 px-2.5 py-1.5 rounded-lg border border-violet-200 cursor-pointer"
            >
              + Tambah
            </button>
          </div>

          {selectedDayItems.length === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700">
                Belum ada konten dijadwalkan pada tanggal ini.
              </p>
              <p className="text-xs text-slate-500">
                Tambahkan jadwal publikasi baru untuk mengisi kalender Q4 2026.
              </p>
              <button
                type="button"
                onClick={() => onCreateOnDate(selectedDate)}
                className="humas-primary-btn text-white text-xs font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>Buat Konten untuk Tanggal Ini</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {selectedDayItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/85 border border-indigo-100 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <PlatformTag platform={item.platform} />
                    <StatusLabel status={item.status} />
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{item.caption}</p>

                  {editingId === item.id ? (
                    <div className="pt-2 border-t border-indigo-100 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="date"
                          min="2026-10-01"
                          max="2026-12-31"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          className="text-xs px-2 py-1.5 rounded-lg border border-indigo-200 bg-white"
                        />
                        <input
                          type="time"
                          value={editTime}
                          onChange={(e) => setEditTime(e.target.value)}
                          className="text-xs px-2 py-1.5 rounded-lg border border-indigo-200 bg-white"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="text-xs text-slate-600 px-2.5 py-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(item.id)}
                          className="text-xs font-semibold text-white bg-violet-600 px-3 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Simpan</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-indigo-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-mono-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {item.scheduledTime} WIB · {item.authorName}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="inline-flex items-center gap-1 text-violet-700 font-semibold hover:underline cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Ubah Jadwal</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
