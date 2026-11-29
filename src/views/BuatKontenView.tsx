import React, { useState } from 'react';
import { Send, Save, CheckCircle2, CalendarDays } from 'lucide-react';
import {
  ContentFormat,
  ContentItem,
  ContentStatus,
  Platform,
  TeamUser,
} from '../types/humaspace';
import { formatTanggalId, PlatformTag, StatusLabel, UserAvatar } from '../components/UiHelpers';

interface BuatKontenViewProps {
  currentUser: TeamUser;
  defaultDate: string;
  onAddContent: (item: ContentItem, submitForApproval: boolean) => void;
  onGoToApproval: () => void;
}

const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'Facebook', 'X', 'YouTube'];
const FORMATS: ContentFormat[] = [
  'Carousel Edukasi',
  'Reels / Video Pendek',
  'Infografis',
  'Siaran Pers',
  'Thread Publik',
  'Video Dokumenter',
];

export const BuatKontenView: React.FC<BuatKontenViewProps> = ({
  currentUser,
  defaultDate,
  onAddContent,
  onGoToApproval,
}) => {
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<Platform>('Instagram');
  const [format, setFormat] = useState<ContentFormat>('Carousel Edukasi');
  const [scheduledDate, setScheduledDate] = useState(
    defaultDate >= '2026-10-01' && defaultDate <= '2026-12-31' ? defaultDate : '2026-11-27'
  );
  const [scheduledTime, setScheduledTime] = useState('10:00');
  const [caption, setCaption] = useState('');
  const [hashtagsRaw, setHashtagsRaw] = useState('#Humaspace2026 #KomunikasiPublik');
  const [editorialNotes, setEditorialNotes] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parsedTags = hashtagsRaw
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : `#${t}`));

  const handleSave = (submitForApproval: boolean) => {
    setError(null);
    if (!title.trim() || !caption.trim()) {
      setError('Judul konten dan teks takarir (caption) wajib diisi.');
      return;
    }

    const status: ContentStatus = submitForApproval ? 'Menunggu' : 'Draf';
    const newItem: ContentItem = {
      id: `cnt-${Date.now()}`,
      title: title.trim(),
      platform,
      format,
      status,
      scheduledDate,
      scheduledTime,
      authorId: currentUser.id,
      authorName: currentUser.name,
      caption: caption.trim(),
      hashtags: parsedTags,
      editorialNotes: editorialNotes.trim() || undefined,
      reach: 0,
      engagement: 0,
      impressions: 0,
      clicks: 0,
    };

    onAddContent(newItem, submitForApproval);
    setFeedback(
      submitForApproval
        ? `Konten "${newItem.title}" berhasil diajukan ke antrean Persetujuan Konten.`
        : `Draf konten "${newItem.title}" berhasil disimpan.`
    );
    setTitle('');
    setCaption('');
    setEditorialNotes('');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* Form Column */}
      <section className="xl:col-span-7 humas-glass rounded-3xl p-6 sm:p-7 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Rancang &amp; Jadwalkan Konten Baru</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Lengkapi detail materi publikasi periode Oktober–Desember 2026 sebelum diajukan ke pimpinan humas.
          </p>
        </div>

        {feedback && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-emerald-800 text-xs sm:text-sm font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
            <button
              type="button"
              onClick={onGoToApproval}
              className="text-xs font-bold text-emerald-800 underline shrink-0 cursor-pointer"
            >
              Lihat Antrean Persetujuan
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="cnt-title" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Judul Kampanye / Konten
            </label>
            <input
              id="cnt-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Sosialisasi Layanan Pengaduan Cepat Desember 2026"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cnt-platform" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Platform Utama
              </label>
              <select
                id="cnt-platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cnt-format" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Format Konten
              </label>
              <select
                id="cnt-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as ContentFormat)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
              >
                {FORMATS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cnt-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tanggal Rencana Tayang (Okt–Des 2026)
              </label>
              <input
                id="cnt-date"
                type="date"
                min="2026-10-01"
                max="2026-12-31"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 font-mono-nums focus:outline-none focus:ring-2 focus:ring-violet-500/35"
              />
            </div>

            <div>
              <label htmlFor="cnt-time" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jam Publikasi (WIB)
              </label>
              <input
                id="cnt-time"
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 font-mono-nums focus:outline-none focus:ring-2 focus:ring-violet-500/35"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cnt-caption" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Takarir / Naskah Publikasi
            </label>
            <textarea
              id="cnt-caption"
              rows={4}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Tuliskan pesan utama publikasi dengan bahasa yang jelas, ramah, dan informatif..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
            />
          </div>

          <div>
            <label htmlFor="cnt-tags" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tagar Kampanye
            </label>
            <input
              id="cnt-tags"
              type="text"
              value={hashtagsRaw}
              onChange={(e) => setHashtagsRaw(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
            />
          </div>

          <div>
            <label htmlFor="cnt-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Catatan untuk Peninjau / Approver (Opsional)
            </label>
            <input
              id="cnt-notes"
              type="text"
              value={editorialNotes}
              onChange={(e) => setEditorialNotes(e.target.value)}
              placeholder="Misal: Mohon cek kesesuaian kutipan narasumber pada slide 3"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200/80 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
            />
          </div>
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-end gap-3 border-t border-indigo-100">
          <button
            type="button"
            onClick={() => handleSave(false)}
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white/90 hover:bg-slate-100 border border-indigo-200/80 inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Draf</span>
          </button>

          <button
            type="button"
            onClick={() => handleSave(true)}
            className="humas-primary-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Ajukan Persetujuan</span>
          </button>
        </div>
      </section>

      {/* Live Preview Column */}
      <aside className="xl:col-span-5 humas-glass rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Pratinjau Kartu Konten</h3>
            <p className="text-xs text-slate-500">Simulasi tampilan sebelum diajukan</p>
          </div>
          <StatusLabel status="Menunggu" />
        </div>

        <div className="rounded-2xl bg-white/90 border border-indigo-100 p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <UserAvatar name={currentUser.name} avatar={currentUser.avatar} size="sm" />
              <div>
                <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500">{currentUser.role}</p>
              </div>
            </div>
            <PlatformTag platform={platform} />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-violet-700">{format}</p>
            <h4 className="text-base font-bold text-slate-900">
              {title.trim() || 'Judul Kampanye Konten Kehumasan'}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {caption.trim() ||
                'Teks takarir akan muncul di sini sesuai naskah yang Anda susun di panel sebelah kiri.'}
            </p>
          </div>

          {parsedTags.length > 0 && (
            <p className="text-xs font-medium text-blue-700">{parsedTags.join(' ')}</p>
          )}

          <div className="pt-3 border-t border-indigo-100 flex items-center justify-between text-xs text-slate-500 font-mono-nums">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-violet-600" />
              {formatTanggalId(scheduledDate)}
            </span>
            <span>{scheduledTime} WIB</span>
          </div>
        </div>
      </aside>
    </div>
  );
};
