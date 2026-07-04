import React from 'react';
import { Check, TrendingUp, Trophy } from 'lucide-react';
import { getHabitTheme, getHabitIcon } from '../utils/helpers.jsx';

export default function StatsTab({
  habits,
  heatmapLogs,
  currentStreakMax,
  recordStreakMax
}) {
  const totalCompletions = heatmapLogs.reduce((acc, log) => acc + log.count, 0);

  return (
    <div className="max-w-[1280px] w-full mx-auto p-container-margin space-y-xl animate-fadeIn relative z-10">
      <div>
        <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Thống kê chỉ số</h3>
        <p className="text-on-surface-variant text-label-sm mt-1">Đánh giá các cột mốc hoàn thành và tỉ lệ kiên trì.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <div className="glass-card p-lg space-y-2">
          <Check className="w-6 h-6 text-blue-500 select-none" />
          <h4 className="text-on-surface-variant text-label-sm uppercase tracking-wider font-bold select-none">Tổng số lần hoàn thành</h4>
          <h3 className="text-display-xl font-bold text-on-surface tracking-tight">
            {totalCompletions} <span className="text-label-md text-on-surface-variant font-normal">lần</span>
          </h3>
        </div>

        <div className="glass-card p-lg space-y-2">
          <TrendingUp className="w-6 h-6 text-emerald-500 select-none" />
          <h4 className="text-on-surface-variant text-label-sm uppercase tracking-wider font-bold select-none">Chuỗi tốt nhất</h4>
          <h3 className="text-display-xl font-bold text-emerald-500 tracking-tight">
            {currentStreakMax} <span className="text-label-md text-on-surface-variant font-normal">Ngày</span>
          </h3>
        </div>

        <div className="glass-card p-lg space-y-2">
          <Trophy className="w-6 h-6 text-yellow-500 select-none" />
          <h4 className="text-on-surface-variant text-label-sm uppercase tracking-wider font-bold select-none">Kỷ lục lâu nhất</h4>
          <h3 className="text-display-xl font-bold text-on-surface tracking-tight">
            {recordStreakMax} <span className="text-label-md text-on-surface-variant font-normal">Ngày</span>
          </h3>
        </div>
      </div>

      <div className="card-minimal p-lg border border-slate-200/50 dark:border-zinc-800/60 space-y-lg">
        <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">Tần suất chi tiết từng thói quen</h4>
        
        <div className="space-y-md">
          {habits.map(habit => {
            const pct = habit.record_streak > 0 ? Math.round((habit.current_streak / habit.record_streak) * 100) : 0;
            const theme = getHabitTheme(habit.emoji);
            
            return (
              <div key={habit.id} className="space-y-2 bg-white/60 dark:bg-zinc-900/60 p-md rounded-xl border border-slate-200/50 dark:border-zinc-800/40">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-md">
                    <span className="text-xl select-none">{getHabitIcon(habit.emoji, "w-5 h-5")}</span>
                    <span className="font-bold text-on-surface">{habit.name}</span>
                  </div>
                  <div className="text-on-surface-variant font-semibold text-xs select-none">
                    Chuỗi: {habit.current_streak} / Kỷ lục: {habit.record_streak} ngày
                  </div>
                </div>
                
                <div className="w-full bg-slate-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-out"
                    style={{
                      width: `${Math.min(100, Math.max(5, pct))}%`,
                      backgroundColor: theme.color
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
