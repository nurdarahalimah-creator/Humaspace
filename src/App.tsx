import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityLog,
  AppSettings,
  ContentItem,
  MenuKey,
  TeamUser,
  UserRole,
} from './types/humaspace';
import {
  INITIAL_ACTIVITIES,
  INITIAL_CONTENTS,
  INITIAL_SETTINGS,
  INITIAL_USERS,
} from './data/initialData';
import { LoginPage } from './components/LoginPage';
import { AppShell } from './components/AppShell';
import { DashboardView } from './views/DashboardView';
import { KalenderView } from './views/KalenderView';
import { BuatKontenView } from './views/BuatKontenView';
import { PersetujuanView } from './views/PersetujuanView';
import { PublikasiView } from './views/PublikasiView';
import { MonitoringView } from './views/MonitoringView';
import { LaporanView } from './views/LaporanView';
import { PenggunaView } from './views/PenggunaView';
import { AktivitasView } from './views/AktivitasView';
import { PengaturanView } from './views/PengaturanView';

const STORAGE_KEY = 'humaspace_state_v5';

export default function App() {
  const [users, setUsers] = useState<TeamUser[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.users)) return parsed.users;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_USERS;
  });

  const [contents, setContents] = useState<ContentItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.contents)) return parsed.contents;
      }
    } catch {
      // ignore
    }
    return INITIAL_CONTENTS;
  });

  const [activities, setActivities] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.activities)) return parsed.activities;
      }
    } catch {
      // ignore
    }
    return INITIAL_ACTIVITIES;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.settings) return parsed.settings;
      }
    } catch {
      // ignore
    }
    return INITIAL_SETTINGS;
  });

  const [currentUser, setCurrentUser] = useState<TeamUser | null>(null);
  const [activeMenu, setActiveMenu] = useState<MenuKey>('dashboard');
  const [selectedDate, setSelectedDate] = useState<string>('2026-11-22');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ users, contents, activities, settings })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [users, contents, activities, settings]);

  const appendActivity = (
    actor: TeamUser,
    action: string,
    target: string,
    type: ActivityLog['type']
  ) => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      actorName: actor.name,
      actorRole: actor.role,
      action,
      target,
      type,
      timestamp: 'Baru saja',
    };
    setActivities((prev) => [newLog, ...prev]);
  };

  const searchedContents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return contents;
    return contents.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.authorName.toLowerCase().includes(q) ||
        c.platform.toLowerCase().includes(q) ||
        c.caption.toLowerCase().includes(q)
    );
  }, [contents, searchQuery]);

  const pendingItems = useMemo(
    () => contents.filter((c) => c.status === 'Menunggu'),
    [contents]
  );

  if (!currentUser) {
    return (
      <LoginPage
        users={users}
        onLogin={(user) => {
          setCurrentUser(user);
          setActiveMenu('dashboard');
        }}
      />
    );
  }

  const handleAddContent = (item: ContentItem, submitForApproval: boolean) => {
    setContents((prev) => [item, ...prev]);
    appendActivity(
      currentUser,
      submitForApproval ? 'mengajukan konten baru untuk persetujuan' : 'menyimpan draf konten',
      item.title,
      submitForApproval ? 'submit' : 'create'
    );
  };

  const handleApprove = (id: string, note: string) => {
    const target = contents.find((c) => c.id === id);
    const nextStatus = settings.autoScheduleAfterApproval ? 'Terjadwal' : 'Disetujui';
    setContents((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: nextStatus,
              approvedBy: currentUser.name,
              reviewerNotes: note,
            }
          : c
      )
    );
    if (target) {
      appendActivity(currentUser, 'menyetujui publikasi konten', target.title, 'approve');
    }
  };

  const handleRequestRevision = (id: string, note: string) => {
    const target = contents.find((c) => c.id === id);
    setContents((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Revisi', reviewerNotes: note } : c))
    );
    if (target) {
      appendActivity(currentUser, 'meminta revisi pada konten', target.title, 'revise');
    }
  };

  const handlePublishNow = (id: string) => {
    const target = contents.find((c) => c.id === id);
    setContents((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: 'Dipublikasikan',
              reach: c.reach || 18400,
              engagement: c.engagement || 1620,
              impressions: c.impressions || 24100,
              clicks: c.clicks || 540,
            }
          : c
      )
    );
    if (target) {
      appendActivity(
        currentUser,
        `mempublikasikan konten ke ${target.platform}`,
        target.title,
        'publish'
      );
    }
  };

  const handleSchedule = (id: string) => {
    const target = contents.find((c) => c.id === id);
    setContents((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Terjadwal' } : c))
    );
    if (target) {
      appendActivity(currentUser, 'menjadwalkan publikasi konten', target.title, 'publish');
    }
  };

  const handleReschedule = (id: string, newDate: string, newTime: string) => {
    const target = contents.find((c) => c.id === id);
    setContents((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, scheduledDate: newDate, scheduledTime: newTime } : c
      )
    );
    if (target) {
      appendActivity(
        currentUser,
        `mengubah jadwal ke ${newDate} ${newTime} WIB untuk`,
        target.title,
        'publish'
      );
    }
  };

  const handleAddUser = (newUser: TeamUser) => {
    setUsers((prev) => [...prev, newUser]);
    appendActivity(currentUser, 'menambahkan anggota tim baru', newUser.name, 'user');
  };

  const handleToggleUserActive = (id: string) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));
    if (target) {
      appendActivity(
        currentUser,
        target.active ? 'menonaktifkan akun pengguna' : 'mengaktifkan kembali akun',
        target.name,
        'user'
      );
    }
  };

  const handleUpdateRole = (id: string, role: UserRole) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
    if (target) {
      appendActivity(currentUser, `memperbarui peran menjadi ${role} untuk`, target.name, 'user');
    }
  };

  const handleSaveSettings = (updated: AppSettings) => {
    setSettings(updated);
    appendActivity(
      currentUser,
      'memperbarui konfigurasi ruang kerja',
      updated.organizationName,
      'settings'
    );
  };

  return (
    <AppShell
      activeMenu={activeMenu}
      onSelectMenu={setActiveMenu}
      currentUser={currentUser}
      onLogout={() => setCurrentUser(null)}
      pendingApprovalCount={pendingItems.length}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      pendingItems={pendingItems}
    >
      {activeMenu === 'dashboard' && (
        <DashboardView
          currentUser={currentUser}
          contents={searchedContents}
          activities={activities}
          onNavigate={setActiveMenu}
          onSelectDateFromMiniCal={(dateStr) => {
            setSelectedDate(dateStr);
            setActiveMenu('kalender');
          }}
        />
      )}

      {activeMenu === 'kalender' && (
        <KalenderView
          contents={searchedContents}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onReschedule={handleReschedule}
          onCreateOnDate={(dateStr) => {
            setSelectedDate(dateStr);
            setActiveMenu('buat-konten');
          }}
        />
      )}

      {activeMenu === 'buat-konten' && (
        <BuatKontenView
          currentUser={currentUser}
          defaultDate={selectedDate}
          onAddContent={handleAddContent}
          onGoToApproval={() => setActiveMenu('persetujuan')}
        />
      )}

      {activeMenu === 'persetujuan' && (
        <PersetujuanView
          contents={searchedContents}
          onApprove={handleApprove}
          onRequestRevision={handleRequestRevision}
        />
      )}

      {activeMenu === 'publikasi' && (
        <PublikasiView
          contents={searchedContents}
          onPublishNow={handlePublishNow}
          onSchedule={handleSchedule}
        />
      )}

      {activeMenu === 'monitoring' && <MonitoringView contents={searchedContents} />}

      {activeMenu === 'laporan' && <LaporanView contents={searchedContents} />}

      {activeMenu === 'pengguna' && (
        <PenggunaView
          users={users}
          onAddUser={handleAddUser}
          onToggleUserActive={handleToggleUserActive}
          onUpdateRole={handleUpdateRole}
        />
      )}

      {activeMenu === 'aktivitas' && <AktivitasView activities={activities} />}

      {activeMenu === 'pengaturan' && (
        <PengaturanView settings={settings} onSaveSettings={handleSaveSettings} />
      )}
    </AppShell>
  );
}
