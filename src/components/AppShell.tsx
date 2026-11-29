import React, { useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  PenSquare,
  CheckSquare,
  Send,
  LineChart,
  FileBarChart2,
  Users,
  History,
  Settings,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
} from 'lucide-react';
import { HumaspaceLogo } from './HumaspaceLogo';
import { ContentItem, MenuKey, TeamUser } from '../types/humaspace';
import { UserAvatar } from './UiHelpers';

interface AppShellProps {
  activeMenu: MenuKey;
  onSelectMenu: (menu: MenuKey) => void;
  currentUser: TeamUser;
  onLogout: () => void;
  pendingApprovalCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  pendingItems: ContentItem[];
  children: React.ReactNode;
}

export const MENU_ITEMS: {
  key: MenuKey;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'dashboard', label: 'Dashboard', subtitle: 'Ringkasan performa & jadwal Q4 2026', icon: LayoutDashboard },
  { key: 'kalender', label: 'Kalender Konten', subtitle: 'Penjadwalan Oktober–Desember 2026', icon: CalendarDays },
  { key: 'buat-konten', label: 'Buat Konten', subtitle: 'Susun draf, materi & jadwal publikasi', icon: PenSquare },
  { key: 'persetujuan', label: 'Persetujuan Konten', subtitle: 'Tinjauan & validasi pimpinan humas', icon: CheckSquare },
  { key: 'publikasi', label: 'Publikasi', subtitle: 'Antrean tayang & arsip terpublikasi', icon: Send },
  { key: 'monitoring', label: 'Monitoring Performa', subtitle: 'Analitik jangkauan & interaksi kanal', icon: LineChart },
  { key: 'laporan', label: 'Laporan & Evaluasi', subtitle: 'Capaian target & ekspor dokumen', icon: FileBarChart2 },
  { key: 'pengguna', label: 'Manajemen Pengguna', subtitle: 'Struktur tim & hak akses peran', icon: Users },
  { key: 'aktivitas', label: 'Riwayat Aktivitas', subtitle: 'Catatan audit perubahan & tindakan', icon: History },
  { key: 'pengaturan', label: 'Pengaturan', subtitle: 'Konfigurasi ruang kerja & kanal resmi', icon: Settings },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeMenu,
  onSelectMenu,
  currentUser,
  onLogout,
  pendingApprovalCount,
  searchQuery,
  onSearchChange,
  pendingItems,
  children,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const activeMeta = MENU_ITEMS.find((m) => m.key === activeMenu) || MENU_ITEMS[0];

  const handleNavClick = (key: MenuKey) => {
    onSelectMenu(key);
    setMobileNavOpen(false);
  };

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-5">
        {/* Official HUMASPACE Logo at Top of Sidebar */}
        <div className="px-1">
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className="w-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl cursor-pointer"
            title="HUMASPACE Dashboard"
          >
            <HumaspaceLogo variant="sidebar" />
          </button>
        </div>

        {/* Navigation List */}
        <nav aria-label="Menu Utama HUMASPACE" className="space-y-1">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.key)}
                className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600/15 via-indigo-500/12 to-blue-500/10 text-violet-900 border border-indigo-200/80 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-violet-700' : 'text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.key === 'persetujuan' && pendingApprovalCount > 0 && (
                  <span className="font-mono-nums text-[11px] font-semibold bg-rose-500 text-white px-2 py-0.5 rounded-full shrink-0">
                    {pendingApprovalCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom User Card & Logout */}
      <div className="pt-4 mt-4 border-t border-indigo-100/80 space-y-2.5">
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/75 border border-indigo-100/90">
          <UserAvatar name={currentUser.name} avatar={currentUser.avatar} size="md" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-900 truncate">{currentUser.name}</p>
            <p className="text-[11px] text-slate-500 truncate">{currentUser.role}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-700 bg-white/80 hover:bg-rose-50 hover:text-rose-700 border border-indigo-100 hover:border-rose-200 transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen humas-canvas flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 p-3 pr-0 no-print">
        <div className="humas-glass rounded-3xl h-[calc(100vh-1.5rem)] sticky top-3 overflow-y-auto">
          {SidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full humas-glass rounded-r-3xl overflow-y-auto z-10">
            <div className="flex justify-end px-4 pt-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Tutup menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col p-3 sm:p-4 lg:p-5 gap-4 sm:gap-5">
        {/* Persistent Top Header with Official Compact Logo on Every Page */}
        <header className="humas-glass rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between gap-4 sticky top-3 z-30 no-print">
          {/* Left Zone: Mobile Hamburger + Official Compact Logo + Active Page Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/80 border border-indigo-100 text-slate-700 hover:bg-indigo-50 shrink-0"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onSelectMenu('dashboard')}
              className="shrink-0 focus:outline-none cursor-pointer"
              title="HUMASPACE"
            >
              <span className="hidden sm:inline-flex">
                <HumaspaceLogo variant="header" />
              </span>
              <span className="inline-flex sm:hidden">
                <HumaspaceLogo variant="mobile" />
              </span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {activeMeta.label}
                </h1>
              </div>
              <p className="hidden md:block text-xs text-slate-500 truncate">
                {activeMeta.subtitle}
              </p>
            </div>
          </div>

          {/* Center/Right Search Input */}
          <div className="hidden md:flex items-center flex-1 max-w-sm mx-2">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari konten, penulis, atau platform..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/85 border border-indigo-100 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400"
              />
            </div>
          </div>

          {/* Right Zone: Notifications & Active Profile */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2.5 rounded-xl bg-white/85 border border-indigo-100 text-slate-700 hover:bg-indigo-50 transition cursor-pointer"
                aria-label="Notifikasi persetujuan"
              >
                <Bell className="w-4 h-4" />
                {pendingItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {pendingItems.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 humas-glass rounded-2xl p-4 z-50 border border-indigo-100 shadow-xl">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold text-slate-900">Antrean Persetujuan Konten</p>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onSelectMenu('persetujuan');
                      }}
                      className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
                    >
                      Tinjau Semua
                    </button>
                  </div>
                  {pendingItems.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3">
                      Semua pengajuan konten telah ditinjau.
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-64 overflow-y-auto">
                      {pendingItems.slice(0, 4).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setNotifOpen(false);
                            onSelectMenu('persetujuan');
                          }}
                          className="w-full text-left p-2.5 rounded-xl bg-white/80 hover:bg-indigo-50/80 border border-indigo-100 transition cursor-pointer"
                        >
                          <p className="text-xs font-semibold text-slate-900 line-clamp-1">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {item.authorName} · {item.platform}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-indigo-100">
              <UserAvatar name={currentUser.name} avatar={currentUser.avatar} size="sm" />
              <div className="text-left">
                <p className="text-xs font-semibold text-slate-900 leading-tight">
                  {currentUser.name}
                </p>
                <p className="text-[11px] text-slate-500 leading-tight">{currentUser.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Viewport */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};
