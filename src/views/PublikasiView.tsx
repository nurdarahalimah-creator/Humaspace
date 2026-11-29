import React, { useMemo, useState } from 'react';
import { Send, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { ContentItem, ContentStatus, Platform } from '../types/humaspace';
import { formatTanggalId, PlatformTag, StatusLabel } from '../components/UiHelpers';

interface PublikasiViewProps {
  contents: ContentItem[];
  onPublishNow: (id: string) => void;
  onSchedule: (id: string) => void;
}

const PLATFORMS: (Platform | 'Semua')[] = ['Semua', 'Instagram', 'TikTok', 'Facebook', 'X', 'YouTube'];

export const PublikasiView: React.FC<PublikasiViewProps> = ({
  contents,
  onPublishNow,
  onSchedule,
}) => {
  const [tab, setTab] = useState<'siap' | 'terpublikasi'>('siap');
  const [platform, setPlatform] = useState<Platform | 'Semua'>('Semua');
  const [toast, setToast] = useState<string | null>(null);

  const items = useMemo(() => {
    const allowedStatuses: ContentStatus[] =
      tab === 'siap' ? ['Disetujui', 'Terjadwal'] : ['Dipublikasikan'];
    return contents
      .filter((c) => allowedStatuses.includes(c.status))
      .filter((c) => (platform === 'Semua' ? true : c.platform === platform))
      .sort((a, b) =>
        tab === 'siap'
          ? a.scheduledDate.localeCompare(b.scheduledDate)
          : b.scheduledDate.localeCompare(a.scheduledDate)
      );
  }, [contents, tab, platform]);

  const readyCount = contents.filter(
    (c) => c.status === 'Disetujui' || c.status === 'Terjadwal'
  ).length;
  const publishedCount = contents.filter((c) => c.status === 'Dipublikasikan').length;

  return (
    <div className="space-y-5">
      <section className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('siap')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              tab === 'siap'
                ? 'humas-primary-btn text-white'
                : 'bg-white/80 text-slate-700 hover:bg-indigo-50 border border-indigo-100'
            }`}
          >
            Antrean Siap Tayang ({readyCount})
          </button>
          <button
            type="button"
            onClick={() => setTab('terpublikasi')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              tab === 'terpublikasi'
                ? 'humas-primary-btn text-white'
                : 'bg-white/80 text-slate-700 hover:bg-indigo-50 border border-indigo-100'
            }`}
          >
            Arsip Terpublikasi ({publishedCount})
          </button>
        </div>

        <select
          aria-label="Filter platform publikasi"
          value={platform}
          onChange={(e) => setPlatform(e.target.value as Platform | 'Semua')}
          className="text-xs font-medium text-slate-700 bg-white/90 border border-indigo-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400"
        >
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              Platform: {p}
            </option>
          ))}
        </select>
      </section>

      {toast && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <section className="humas-glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-indigo-100 bg-white/60 text-xs font-semibold text-slate-500">
                <th className="py-3.5 px-5">Konten &amp; Format</th>
                <th className="py-3.5 px-4">Platform</th>
                <th className="py-3.5 px-4">Jadwal Tayang</th>
                <th className="py-3.5 px-4">Penanggung Jawab</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-100/80 text-sm">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-slate-500">
                    Tidak ada konten pada daftar publikasi ini.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-white/65 transition">
                    <td className="py-3.5 px-5 max-w-xs">
                      <p className="font-semibold text-slate-900 truncate">{item.title}</p>
                      <p className="text-xs text-slate-500 truncate">{item.format}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <PlatformTag platform={item.platform} />
                    </td>
                    <td className="py-3.5 px-4 font-mono-nums text-xs text-slate-700 whitespace-nowrap">
                      {formatTanggalId(item.scheduledDate)} · {item.scheduledTime} WIB
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                      {item.authorName}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusLabel status={item.status} />
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      {tab === 'siap' ? (
                        <div className="inline-flex items-center gap-2">
                          {item.status === 'Disetujui' && (
                            <button
                              type="button"
                              onClick={() => {
                                onSchedule(item.id);
                                setToast(`"${item.title}" masuk ke jadwal otomatis.`);
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <CalendarCheck className="w-3.5 h-3.5" />
                              <span>Jadwalkan</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              onPublishNow(item.id);
                              setToast(`"${item.title}" berhasil dipublikasikan ke ${item.platform}.`);
                            }}
                            className="humas-primary-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Publikasikan</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-mono-nums text-slate-500">
                          {item.reach.toLocaleString('id-ID')} jangkauan
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
