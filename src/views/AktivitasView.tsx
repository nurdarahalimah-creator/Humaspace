import React, { useMemo, useState } from 'react';
import { History } from 'lucide-react';
import { ActivityLog, ActivityType } from '../types/humaspace';
import { UserAvatar } from '../components/UiHelpers';

interface AktivitasViewProps {
  activities: ActivityLog[];
}

const FILTER_OPTIONS: { key: ActivityType | 'all'; label: string }[] = [
  { key: 'all', label: 'Semua Aktivitas' },
  { key: 'approve', label: 'Persetujuan' },
  { key: 'submit', label: 'Pengajuan' },
  { key: 'publish', label: 'Publikasi' },
  { key: 'revise', label: 'Revisi' },
  { key: 'create', label: 'Pembuatan' },
  { key: 'user', label: 'Pengguna' },
  { key: 'settings', label: 'Pengaturan' },
];

export const AktivitasView: React.FC<AktivitasViewProps> = ({ activities }) => {
  const [filter, setFilter] = useState<ActivityType | 'all'>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return activities;
    return activities.filter((a) => a.type === filter);
  }, [activities, filter]);

  return (
    <div className="space-y-5">
      <section className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <History className="w-5 h-5 text-violet-700" />
          <div>
            <h2 className="text-base font-bold text-slate-900">Jejak Audit &amp; Aktivitas Tim</h2>
            <p className="text-xs text-slate-500">
              Catatan kronologis setiap pengajuan, persetujuan, publikasi, dan perubahan sistem
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                filter === f.key
                  ? 'humas-primary-btn text-white'
                  : 'bg-white/80 text-slate-600 hover:bg-indigo-50 border border-indigo-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="humas-glass rounded-3xl p-5 sm:p-6">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            Belum ada riwayat aktivitas untuk kategori ini.
          </p>
        ) : (
          <div className="divide-y divide-indigo-100/80">
            {filtered.map((act) => (
              <div
                key={act.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <UserAvatar name={act.actorName} size="md" />
                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-bold text-slate-900">{act.actorName}</span>{' '}
                      <span className="text-slate-500 text-xs">({act.actorRole})</span>{' '}
                      {act.action}{' '}
                      <span className="font-semibold text-indigo-900">“{act.target}”</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 font-mono-nums">{act.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
