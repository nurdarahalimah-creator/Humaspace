import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, MessageSquareText, CalendarDays } from 'lucide-react';
import { ContentItem, ContentStatus } from '../types/humaspace';
import { formatTanggalId, PlatformTag, StatusLabel } from '../components/UiHelpers';

interface PersetujuanViewProps {
  contents: ContentItem[];
  onApprove: (id: string, note: string) => void;
  onRequestRevision: (id: string, note: string) => void;
}

const FILTER_TABS: { key: ContentStatus | 'Semua'; label: string }[] = [
  { key: 'Menunggu', label: 'Menunggu Tinjauan' },
  { key: 'Revisi', label: 'Perlu Revisi' },
  { key: 'Disetujui', label: 'Sudah Disetujui' },
  { key: 'Semua', label: 'Semua Pengajuan' },
];

export const PersetujuanView: React.FC<PersetujuanViewProps> = ({
  contents,
  onApprove,
  onRequestRevision,
}) => {
  const [filter, setFilter] = useState<ContentStatus | 'Semua'>('Menunggu');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const queue = useMemo(() => {
    const base = contents.filter((c) =>
      filter === 'Semua' ? true : c.status === filter
    );
    return base.sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
  }, [contents, filter]);

  const activeItem = useMemo(() => {
    if (selectedId) {
      const found = queue.find((q) => q.id === selectedId);
      if (found) return found;
    }
    return queue[0] || null;
  }, [queue, selectedId]);

  const handleApprove = (id: string) => {
    onApprove(id, reviewNote.trim() || 'Disetujui sesuai standar editorial HUMASPACE.');
    setActionMsg('Konten berhasil disetujui dan siap dijadwalkan untuk publikasi.');
    setReviewNote('');
  };

  const handleRevise = (id: string) => {
    if (!reviewNote.trim()) {
      setActionMsg('Tuliskan catatan revisi terlebih dahulu agar kreator mengetahui perbaikannya.');
      return;
    }
    onRequestRevision(id, reviewNote.trim());
    setActionMsg('Permintaan revisi telah dikirimkan ke penulis konten.');
    setReviewNote('');
  };

  return (
    <div className="space-y-5">
      {/* Filter Tabs */}
      <section className="humas-glass rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((t) => {
            const count =
              t.key === 'Semua'
                ? contents.length
                : contents.filter((c) => c.status === t.key).length;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  setFilter(t.key);
                  setSelectedId(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer inline-flex items-center gap-2 ${
                  filter === t.key
                    ? 'humas-primary-btn text-white'
                    : 'bg-white/80 text-slate-700 hover:bg-indigo-50 border border-indigo-100'
                }`}
              >
                <span>{t.label}</span>
                <span className="font-mono-nums opacity-85">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {actionMsg && (
        <div className="rounded-2xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-xs sm:text-sm font-medium text-indigo-900">
          {actionMsg}
        </div>
      )}

      {/* Split List + Detail Review */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-5 humas-glass rounded-3xl p-4 sm:p-5 space-y-2.5">
          {queue.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Tidak ada konten pada kategori ini.
            </div>
          ) : (
            queue.map((item) => {
              const isSelected = activeItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setActionMsg(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl transition cursor-pointer border space-y-2 ${
                    isSelected
                      ? 'bg-indigo-50/95 border-violet-500 shadow-xs'
                      : 'bg-white/80 hover:bg-white border-indigo-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <PlatformTag platform={item.platform} />
                    <StatusLabel status={item.status} />
                  </div>
                  <p className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</p>
                  <p className="text-xs text-slate-500 font-mono-nums">
                    {item.authorName} · {formatTanggalId(item.scheduledDate)} ({item.scheduledTime} WIB)
                  </p>
                </button>
              );
            })
          )}
        </section>

        <section className="lg:col-span-7 humas-glass rounded-3xl p-6 sm:p-7">
          {!activeItem ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Pilih salah satu konten di sebelah kiri untuk meninjau naskah dan memberikan persetujuan.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-indigo-100 pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <PlatformTag platform={activeItem.platform} />
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.format}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {activeItem.title}
                  </h2>
                </div>
                <StatusLabel status={activeItem.status} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white/80 border border-indigo-100">
                  <p className="text-slate-500">Pengaju / Penulis</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{activeItem.authorName}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/80 border border-indigo-100">
                  <p className="text-slate-500">Rencana Jadwal Tayang</p>
                  <p className="font-semibold text-slate-900 mt-0.5 font-mono-nums inline-flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-violet-600" />
                    {formatTanggalId(activeItem.scheduledDate)} · {activeItem.scheduledTime} WIB
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/85 border border-indigo-100 space-y-2">
                <p className="text-xs font-semibold text-slate-500">Takarir &amp; Tagar</p>
                <p className="text-sm text-slate-800 leading-relaxed">{activeItem.caption}</p>
                {activeItem.hashtags.length > 0 && (
                  <p className="text-xs font-medium text-blue-700 pt-1">
                    {activeItem.hashtags.join(' ')}
                  </p>
                )}
              </div>

              {(activeItem.editorialNotes || activeItem.reviewerNotes) && (
                <div className="p-4 rounded-2xl bg-amber-50/75 border border-amber-200/80 space-y-1">
                  <p className="text-xs font-semibold text-amber-900 inline-flex items-center gap-1.5">
                    <MessageSquareText className="w-3.5 h-3.5" />
                    Catatan Editorial / Peninjau
                  </p>
                  <p className="text-xs text-amber-900">
                    {activeItem.reviewerNotes || activeItem.editorialNotes}
                  </p>
                </div>
              )}

              <div className="space-y-3 pt-2 border-t border-indigo-100">
                <label htmlFor="review-note" className="block text-xs font-semibold text-slate-700">
                  Catatan Persetujuan atau Arahan Revisi
                </label>
                <textarea
                  id="review-note"
                  rows={3}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="Tuliskan catatan persetujuan atau poin revisi yang diperlukan..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
                />

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => handleRevise(activeItem.id)}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Minta Revisi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApprove(activeItem.id)}
                    className="humas-primary-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Setujui Konten</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
