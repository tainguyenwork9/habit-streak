import React from 'react';
import { Trophy, Lock } from 'lucide-react';
import { getGlowClass } from '../utils/helpers.jsx';

export default function AchievementsTab({ achievements }) {
  return (
    <div className="max-w-[1280px] w-full mx-auto p-container-margin space-y-xl animate-fadeIn relative z-10">
      <div>
        <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Huy chương & Thành tựu</h3>
        <p className="text-on-surface-variant text-label-sm mt-1">Đạt các chuỗi ngày kỷ lục để thăng hạng và mở khóa huy chương phát sáng viền nét mảnh.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className={`card-minimal p-lg border transition-[border-color,box-shadow,opacity] duration-200 flex items-center gap-lg ${
              ach.unlocked ? `bg-white dark:bg-zinc-900 ${getGlowClass(ach.id)}` : 'border-slate-200/50 dark:border-zinc-800/20 opacity-55'
            }`}
          >
            <div className={`w-14 h-14 rounded-xl border flex items-center justify-center text-2xl shadow-sm select-none ${
              ach.unlocked ? 'border-slate-300 bg-slate-50 text-blue-500' : 'border-slate-200/30 text-on-surface-variant'
            }`}>
              {ach.unlocked ? (
                <Trophy className="w-6 h-6 text-blue-500" />
              ) : (
                <Lock className="w-6 h-6 text-on-surface-variant/40" />
              )}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-sm">
                <h4 className="font-label-md font-bold text-on-surface">{ach.title}</h4>
                {ach.unlocked ? (
                  <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/10 select-none">
                    Đã mở khóa
                  </span>
                ) : (
                  <span className="bg-slate-100 text-on-surface-variant text-[10px] font-semibold px-2 py-0.5 rounded select-none">
                    Khóa
                  </span>
                )}
              </div>
              <p className="text-on-surface-variant text-xs">{ach.description}</p>
              <p className="text-[10px] text-blue-500 font-mono-sm">Yêu cầu kỷ lục: {ach.requiredStreak} ngày</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
