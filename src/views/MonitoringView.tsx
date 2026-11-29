import React, { useMemo, useState } from 'react';
import { Eye, Heart, MousePointerClick, Users } from 'lucide-react';
import { ContentItem, Platform } from '../types/humaspace';
import { formatTanggalId, PLATFORM_COLORS, PlatformTag } from '../components/UiHelpers';

interface MonitoringViewProps {
  contents: ContentItem[];
}

const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'Facebook', 'X', 'YouTube'];

export const MonitoringView: React.FC<MonitoringViewProps> = ({ contents }) => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'Semua'>('Semua');

  const publishedItems = useMemo(() => {
    return contents
      .filter((c) => c.status === 'Dipublikasikan')
      .filter((c) => (selectedPlatform === 'Semua' ? true : c.platform === selectedPlatform))
      .sort((a, b) => b.reach - a.reach);
  }, [contents, selectedPlatform]);

  const totals = useMemo(() => {
    const reach = publishedItems.reduce((acc, c) => acc + c.reach, 0);
    const impressions = publishedItems.reduce((acc, c) => acc + c.impressions, 0);
    const engagement = publishedItems.reduce((acc, c) => acc + c.engagement, 0);
    const clicks = publishedItems.reduce((acc, c) => acc + c.clicks, 0);
    const er = reach > 0 ? ((engagement / reach) * 100).toFixed(2) : '0.00';
    return { reach, impressions, engagement, clicks, er };
  }, [publishedItems]);

  const channelComparison = useMemo(() => {
    const pubAll = contents.filter((c) => c.status === 'Dipublikasikan');
    const maxReach = Math.max(
      ...PLATFORMS.map((p) =>
        pubAll.filter((c) => c.platform === p).reduce((a, b) => a + b.reach, 0)
      ),
      1
    );
    return PLATFORMS.map((p) => {
      const list = pubAll.filter((c) => c.platform === p);
      const reach = list.reduce((a, b) => a + b.reach, 0);
      const engagement = list.reduce((a, b) => a + b.engagement, 0);
      return {
        platform: p,
        count: list.length,
        reach,
        engagement,
        pctWidth: Math.round((reach / maxReach) * 100),
        color: PLATFORM_COLORS[p],
      };
    }).sort((a, b) => b.reach - a.reach);
  }, [contents]);

  return (
    <div className="space-y-5">
      {/* Filter Header */}
      <section className="humas-glass rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Monitoring Kinerja Publikasi Q4 2026
          </h2>
          <p className="text-xs text-slate-500">
            Data agregat jangkauan, tayangan, dan interaksi audiens per kanal resmi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-white/80 p-1 rounded-xl border border-indigo-100">
          {(['Semua', ...PLATFORMS] as (Platform | 'Semua')[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setSelectedPlatform(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                selectedPlatform === p
                  ? 'humas-primary-btn text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* 4 Performance KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="humas-glass rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Jangkauan</span>
            <Users className="w-4 h-4 text-violet-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 font-mono-nums">
            {totals.reach.toLocaleString('id-ID')}
          </p>
          <p className="text-xs text-emerald-700 font-medium">+14,2% dibanding periode Q3</p>
        </div>

        <div className="humas-glass rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Tayangan</span>
            <Eye className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 font-mono-nums">
            {totals.impressions.toLocaleString('id-ID')}
          </p>
          <p className="text-xs text-blue-700 font-medium">Akumulasi Okt–Nov 2026</p>
        </div>

        <div className="humas-glass rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Tingkat Interaksi</span>
            <Heart className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 font-mono-nums">{totals.er}%</p>
          <p className="text-xs text-indigo-700 font-medium">
            {totals.engagement.toLocaleString('id-ID')} total interaksi
          </p>
        </div>

        <div className="humas-glass rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Klik Tautan Resmi</span>
            <MousePointerClick className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 font-mono-nums">
            {totals.clicks.toLocaleString('id-ID')}
          </p>
          <p className="text-xs text-slate-500 font-medium">Trafik portal layanan</p>
        </div>
      </section>

      {/* Channel Comparison Bars */}
      <section className="humas-glass rounded-3xl p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900">Perbandingan Jangkauan Antar Kanal</h3>
        <div className="space-y-4">
          {channelComparison.map((ch) => (
            <div key={ch.platform} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <PlatformTag platform={ch.platform} />
                <span className="font-mono-nums font-semibold text-slate-800">
                  {ch.reach.toLocaleString('id-ID')} jangkauan · {ch.engagement.toLocaleString('id-ID')} interaksi
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-indigo-100/80 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${ch.pctWidth}%`, backgroundColor: ch.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Performing Content Table */}
      <section className="humas-glass rounded-3xl overflow-hidden">
        <div className="px-6 py-4 border-b border-indigo-100">
          <h3 className="text-base font-bold text-slate-900">Peringkat Performa Konten Terpublikasi</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-indigo-100 bg-white/60 text-xs font-semibold text-slate-500">
                <th className="py-3 px-5">Judul Konten</th>
                <th className="py-3 px-4">Platform</th>
                <th className="py-3 px-4">Tanggal Tayang</th>
                <th className="py-3 px-4 text-right">Jangkauan</th>
                <th className="py-3 px-4 text-right">Interaksi</th>
                <th className="py-3 px-5 text-right">Engagement Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-100/80 text-sm">
              {publishedItems.map((item) => {
                const rate = item.reach > 0 ? ((item.engagement / item.reach) * 100).toFixed(2) : '0.00';
                return (
                  <tr key={item.id} className="hover:bg-white/60 transition">
                    <td className="py-3.5 px-5 font-semibold text-slate-900 max-w-xs truncate">
                      {item.title}
                    </td>
                    <td className="py-3.5 px-4">
                      <PlatformTag platform={item.platform} />
                    </td>
                    <td className="py-3.5 px-4 font-mono-nums text-xs text-slate-600">
                      {formatTanggalId(item.scheduledDate)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-nums text-slate-900">
                      {item.reach.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-nums text-slate-900">
                      {item.engagement.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-nums font-semibold text-violet-700">
                      {rate}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
