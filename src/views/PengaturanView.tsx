import React, { useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { AppSettings, Platform } from '../types/humaspace';
import { HumaspaceLogo } from '../components/HumaspaceLogo';
import { PlatformTag } from '../components/UiHelpers';

interface PengaturanViewProps {
  settings: AppSettings;
  onSaveSettings: (updated: AppSettings) => void;
}

const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'Facebook', 'X', 'YouTube'];

export const PengaturanView: React.FC<PengaturanViewProps> = ({ settings, onSaveSettings }) => {
  const [form, setForm] = useState<AppSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const togglePlatform = (p: Platform) => {
    setForm((prev) => ({
      ...prev,
      connectedPlatforms: {
        ...prev.connectedPlatforms,
        [p]: {
          ...prev.connectedPlatforms[p],
          connected: !prev.connectedPlatforms[p].connected,
        },
      },
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {savedNotice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Pengaturan ruang kerja HUMASPACE berhasil disimpan.</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Organization & Workflow Preferences */}
        <section className="xl:col-span-7 humas-glass rounded-3xl p-6 sm:p-7 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">Identitas Ruang Kerja &amp; Alur Kerja</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Atur preferensi organisasi, zona waktu publikasi, dan kebijakan persetujuan konten
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Unit / Organisasi
              </label>
              <input
                type="text"
                value={form.organizationName}
                onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Deskripsi Ruang Kerja
              </label>
              <input
                type="text"
                value={form.workspaceTagline}
                onChange={(e) => setForm({ ...form, workspaceTagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Zona Waktu Standar Penjadwalan
              </label>
              <select
                value={form.defaultTimezone}
                onChange={(e) => setForm({ ...form, defaultTimezone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-indigo-200 text-sm text-slate-900"
              >
                <option value="Asia/Jakarta (WIB · UTC+7)">Asia/Jakarta (WIB · UTC+7)</option>
                <option value="Asia/Makassar (WITA · UTC+8)">Asia/Makassar (WITA · UTC+8)</option>
                <option value="Asia/Jayapura (WIT · UTC+9)">Asia/Jayapura (WIT · UTC+9)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-indigo-100 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Aturan Persetujuan &amp; Notifikasi</h3>

            {[
              {
                key: 'requireTwoStepApproval' as const,
                label: 'Wajib validasi Kepala Divisi Koordinasi Dan Strategi Kehumasan sebelum konten dijadwalkan',
              },
              {
                key: 'autoNotifyApprover' as const,
                label: 'Kirim notifikasi instan saat kreator mengajukan konten baru',
              },
              {
                key: 'autoScheduleAfterApproval' as const,
                label: 'Pindahkan otomatis ke status Terjadwal setelah disetujui',
              },
              {
                key: 'weeklyDigestEmail' as const,
                label: 'Kirim ringkasan performa mingguan setiap hari Senin',
              },
            ].map((opt) => (
              <label
                key={opt.key}
                className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/75 border border-indigo-100 cursor-pointer"
              >
                <span className="text-xs sm:text-sm text-slate-700 font-medium">{opt.label}</span>
                <input
                  type="checkbox"
                  checked={form[opt.key]}
                  onChange={(e) => setForm({ ...form, [opt.key]: e.target.checked })}
                  className="w-4 h-4 accent-violet-600 rounded cursor-pointer shrink-0"
                />
              </label>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="humas-primary-btn text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Pengaturan</span>
            </button>
          </div>
        </section>

        {/* Right: Official Brand Card & Social Channel Connections */}
        <aside className="xl:col-span-5 space-y-5">
          <div className="humas-glass rounded-3xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Identitas Merek Resmi HUMASPACE</h3>
            <div className="flex justify-center py-2">
              <HumaspaceLogo variant="login" />
            </div>
            <p className="text-xs text-slate-600 text-center leading-relaxed">
              Logo resmi HUMASPACE diterapkan secara konsisten pada halaman masuk, bilah navigasi utama, serta tajuk seluruh modul operasional aplikasi.
            </p>
          </div>

          <div className="humas-glass rounded-3xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Kanal Media Sosial Terhubung</h3>
            <div className="space-y-2.5">
              {PLATFORMS.map((p) => {
                const info = form.connectedPlatforms[p];
                return (
                  <div
                    key={p}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/80 border border-indigo-100"
                  >
                    <div>
                      <PlatformTag platform={p} />
                      <p className="text-xs text-slate-500 mt-0.5">{info.handle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => togglePlatform(p)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                        info.connected
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {info.connected ? 'Terhubung' : 'Nonaktif'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
};
