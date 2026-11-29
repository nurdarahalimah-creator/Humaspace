import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Send,
  FileEdit,
  CalendarCheck,
  Instagram,
  Youtube,
  Facebook,
  MessageSquare,
  Video,
} from 'lucide-react';
import { ContentStatus, Platform } from '../types/humaspace';

export const STATUS_CONFIG: Record<
  ContentStatus,
  { color: string; bg: string; border: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Dipublikasikan: {
    color: 'text-emerald-700',
    bg: 'bg-emerald-50/90',
    border: 'border-emerald-200/80',
    icon: CheckCircle2,
  },
  Terjadwal: {
    color: 'text-blue-700',
    bg: 'bg-blue-50/90',
    border: 'border-blue-200/80',
    icon: CalendarCheck,
  },
  Disetujui: {
    color: 'text-indigo-700',
    bg: 'bg-indigo-50/90',
    border: 'border-indigo-200/80',
    icon: Send,
  },
  Menunggu: {
    color: 'text-amber-700',
    bg: 'bg-amber-50/90',
    border: 'border-amber-200/80',
    icon: Clock,
  },
  Revisi: {
    color: 'text-rose-700',
    bg: 'bg-rose-50/90',
    border: 'border-rose-200/80',
    icon: AlertCircle,
  },
  Draf: {
    color: 'text-slate-700',
    bg: 'bg-slate-100/90',
    border: 'border-slate-200/80',
    icon: FileEdit,
  },
};

export const StatusLabel: React.FC<{ status: ContentStatus }> = ({ status }) => {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 ${cfg.bg} ${cfg.color} ${cfg.border}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
};

export const PLATFORM_COLORS: Record<Platform, string> = {
  Instagram: '#7C3AED',
  TikTok: '#2563EB',
  Facebook: '#0284C7',
  X: '#4F46E5',
  YouTube: '#DC2626',
};

export const PlatformTag: React.FC<{ platform: Platform }> = ({ platform }) => {
  const getIcon = () => {
    switch (platform) {
      case 'Instagram':
        return <Instagram className="w-3.5 h-3.5 text-violet-600" />;
      case 'TikTok':
        return <Video className="w-3.5 h-3.5 text-blue-600" />;
      case 'Facebook':
        return <Facebook className="w-3.5 h-3.5 text-sky-600" />;
      case 'X':
        return <MessageSquare className="w-3.5 h-3.5 text-indigo-700" />;
      case 'YouTube':
        return <Youtube className="w-3.5 h-3.5 text-rose-600" />;
    }
  };

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0">
      {getIcon()}
      <span>{platform}</span>
    </span>
  );
};

export const CALENDAR_STATUS_STYLES: Record<
  ContentStatus,
  { chip: string; miniCell: string; dot: string }
> = {
  Dipublikasikan: {
    chip: 'bg-emerald-100/95 text-emerald-900 border border-emerald-200/90',
    miniCell: 'bg-emerald-100 text-emerald-900 font-semibold hover:bg-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  Terjadwal: {
    chip: 'bg-blue-100/95 text-blue-900 border border-blue-200/90',
    miniCell: 'bg-blue-100 text-blue-900 font-semibold hover:bg-blue-200/80',
    dot: 'bg-blue-500',
  },
  Disetujui: {
    chip: 'bg-violet-100/95 text-violet-900 border border-violet-200/90',
    miniCell: 'bg-violet-100 text-violet-900 font-semibold hover:bg-violet-200/80',
    dot: 'bg-violet-600',
  },
  Menunggu: {
    chip: 'bg-amber-100/95 text-amber-950 border border-amber-200/90',
    miniCell: 'bg-amber-100 text-amber-950 font-semibold hover:bg-amber-200/80',
    dot: 'bg-amber-500',
  },
  Revisi: {
    chip: 'bg-rose-100/95 text-rose-900 border border-rose-200/90',
    miniCell: 'bg-rose-100 text-rose-900 font-semibold hover:bg-rose-200/80',
    dot: 'bg-rose-500',
  },
  Draf: {
    chip: 'bg-slate-200/85 text-slate-800 border border-slate-300/80',
    miniCell: 'bg-slate-200 text-slate-800 font-semibold hover:bg-slate-300/80',
    dot: 'bg-slate-500',
  },
};

const AVATAR_GRADIENTS = [
  'from-violet-600 to-indigo-600',
  'from-blue-600 to-indigo-700',
  'from-purple-600 to-blue-600',
  'from-indigo-600 to-sky-600',
];

export const UserAvatar: React.FC<{
  name: string;
  avatar?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ name, size = 'md' }) => {
  const initials = name
    .split(' ')
    .filter((w) => w.length > 0 && !w.includes(','))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  const sizeClasses =
    size === 'sm'
      ? 'w-8 h-8 text-xs'
      : size === 'lg'
        ? 'w-12 h-12 text-base'
        : 'w-9 h-9 text-xs';

  const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const grad = AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];

  return (
    <div
      className={`${sizeClasses} rounded-full bg-gradient-to-br ${grad} text-white font-semibold tracking-tight flex items-center justify-center shrink-0 shadow-xs select-none`}
      aria-label={name}
    >
      {initials}
    </div>
  );
};

const BULAN_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function formatTanggalId(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d} ${BULAN_ID[m - 1]} ${y}`;
}
