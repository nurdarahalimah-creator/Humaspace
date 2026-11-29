import React, { useState } from 'react';
import { UserPlus, Shield, CheckCircle2, X, Eye, EyeOff } from 'lucide-react';
import { TeamUser, UserRole } from '../types/humaspace';
import { UserAvatar } from '../components/UiHelpers';

interface PenggunaViewProps {
  users: TeamUser[];
  onAddUser: (user: TeamUser) => void;
  onToggleUserActive: (id: string) => void;
  onUpdateRole: (id: string, role: UserRole) => void;
}

const ROLES: UserRole[] = [
  'Kepala Divisi Koordinasi Dan Strategi Kehumasan',
  'Staff Administrasi dan Persetujuan Publikasi',
  'Staff Produksi Konten Kreatif (Visual Dan Copywriting)',
  'Staff Penjadwalan Dan Distribusi Media Digital',
];

export const PenggunaView: React.FC<PenggunaViewProps> = ({
  users,
  onAddUser,
  onToggleUserActive,
  onUpdateRole,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('humaspace123');
  const [showPasswords, setShowPasswords] = useState(true);
  const [role, setRole] = useState<UserRole>('Staff Produksi Konten Kreatif (Visual Dan Copywriting)');
  const [division, setDivision] = useState('Produksi Konten & Media');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const newUser: TeamUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      password: password.trim() || 'humaspace123',
      role,
      division: division.trim() || 'Tim Kehumasan',
      active: true,
      lastActive: 'Baru ditambahkan',
      totalContributed: 0,
    };
    onAddUser(newUser);
    setFeedback(`${newUser.name} berhasil ditambahkan sebagai ${newUser.role}.`);
    setName('');
    setEmail('');
    setPassword('humaspace123');
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <section className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Struktur Tim &amp; Akses Pengguna HUMASPACE
          </h2>
          <p className="text-xs text-slate-500">
            {users.filter((u) => u.active).length} anggota aktif dari {users.length} akun terdaftar
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowPasswords((prev) => !prev)}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-indigo-900 bg-white/85 hover:bg-indigo-50 border border-indigo-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showPasswords ? 'Sembunyikan Sandi' : 'Perlihatkan Sandi'}</span>
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="humas-primary-btn text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Tambah Anggota</span>
          </button>
        </div>
      </section>

      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <section className="humas-glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-indigo-100 bg-white/60 text-xs font-semibold text-slate-500">
                <th className="py-3.5 px-5">Anggota Tim</th>
                <th className="py-3.5 px-4">Divisi</th>
                <th className="py-3.5 px-4">Peran Akses</th>
                <th className="py-3.5 px-4">Kata Sandi</th>
                <th className="py-3.5 px-4 text-right">Kontribusi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Pengelolaan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-100/80 text-sm">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-white/65 transition">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <UserAvatar name={u.name} avatar={u.avatar} size="md" />
                      <div>
                        <p className="font-semibold text-slate-900">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600">{u.division}</td>
                  <td className="py-3.5 px-4">
                    <div className="inline-flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                      <select
                        aria-label={`Ubah peran ${u.name}`}
                        value={u.role}
                        onChange={(e) => onUpdateRole(u.id, e.target.value as UserRole)}
                        className="max-w-[260px] text-xs font-medium text-slate-800 bg-white/90 border border-indigo-100 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-400"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono-nums text-xs font-medium text-slate-800">
                    {showPasswords ? u.password || 'humaspace123' : '••••••••••••'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-nums text-xs font-semibold text-slate-800">
                    {u.totalContributed} konten
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                        u.active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {u.active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => onToggleUserActive(u.id)}
                      className="text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
                    >
                      {u.active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs">
          <div className="humas-glass rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Tambah Anggota Tim Humas</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Intan Permatasari"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Kedinasan
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@humaspace.id"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kata Sandi
                </label>
                <input
                  type="text"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-sm font-mono-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Peran</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-sm"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Divisi</label>
                <input
                  type="text"
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="humas-primary-btn px-5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
                >
                  Simpan Anggota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
