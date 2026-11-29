export type MenuKey =
  | 'dashboard'
  | 'kalender'
  | 'buat-konten'
  | 'persetujuan'
  | 'publikasi'
  | 'monitoring'
  | 'laporan'
  | 'pengguna'
  | 'aktivitas'
  | 'pengaturan';

export type Platform = 'Instagram' | 'TikTok' | 'Facebook' | 'X' | 'YouTube';

export type ContentStatus =
  | 'Draf'
  | 'Menunggu'
  | 'Disetujui'
  | 'Terjadwal'
  | 'Dipublikasikan'
  | 'Revisi';

export type ContentFormat =
  | 'Carousel Edukasi'
  | 'Reels / Video Pendek'
  | 'Infografis'
  | 'Siaran Pers'
  | 'Thread Publik'
  | 'Video Dokumenter';

export interface ContentItem {
  id: string;
  title: string;
  platform: Platform;
  format: ContentFormat;
  status: ContentStatus;
  scheduledDate: string; // YYYY-MM-DD (Oct-Dec 2026)
  scheduledTime: string; // HH:mm
  authorId: string;
  authorName: string;
  caption: string;
  hashtags: string[];
  editorialNotes?: string;
  reviewerNotes?: string;
  approvedBy?: string;
  thumbnail?: string;
  reach: number;
  engagement: number;
  impressions: number;
  clicks: number;
}

export type UserRole =
  | 'Kepala Divisi Koordinasi Dan Strategi Kehumasan'
  | 'Staff Administrasi dan Persetujuan Publikasi'
  | 'Staff Produksi Konten Kreatif (Visual Dan Copywriting)'
  | 'Staff Penjadwalan Dan Distribusi Media Digital';

export interface TeamUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  division: string;
  avatar?: string;
  active: boolean;
  lastActive: string;
  totalContributed: number;
}

export type ActivityType =
  | 'create'
  | 'submit'
  | 'approve'
  | 'revise'
  | 'publish'
  | 'user'
  | 'settings';

export interface ActivityLog {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  target: string;
  type: ActivityType;
  timestamp: string;
}

export interface AppSettings {
  organizationName: string;
  workspaceTagline: string;
  defaultTimezone: string;
  requireTwoStepApproval: boolean;
  autoNotifyApprover: boolean;
  autoScheduleAfterApproval: boolean;
  weeklyDigestEmail: boolean;
  connectedPlatforms: Record<Platform, { connected: boolean; handle: string }>;
}
