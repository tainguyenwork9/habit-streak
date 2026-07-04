import React from 'react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';

export default function CalendarTab({
  calendarMonth,
  calendarYear,
  setCalendarMonth,
  setCalendarYear,
  calendarGrid,
  heatmapMap,
  activeStreakDates,
  todayStr
}) {
  return (
    <div className="max-w-[1280px] w-full mx-auto p-container-margin space-y-lg animate-fadeIn relative z-10">
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-zinc-800/60 pb-md">
        <div>
          <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Lịch thói quen</h3>
          <p className="text-on-surface-variant text-label-sm mt-1">Lịch sử và ngọn lửa chuỗi hoạt động liên tiếp.</p>
        </div>
        
        {/* Month Navigation */}
        <div className="flex items-center gap-md bg-white/60 dark:bg-zinc-950/60 border border-slate-200/50 dark:border-zinc-800/60 px-md py-1.5 rounded-xl shadow-sm select-none">
          <button
            onClick={() => {
              if (calendarMonth === 0) {
                setCalendarMonth(11);
                setCalendarYear(prev => prev - 1);
              } else {
                setCalendarMonth(prev => prev - 1);
              }
            }}
            className="hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full p-1 text-on-surface-variant hover:text-on-surface focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-label-md min-w-[100px] text-center text-on-surface">
            Tháng {calendarMonth + 1}, {calendarYear}
          </span>
          <button
            onClick={() => {
              if (calendarMonth === 11) {
                setCalendarMonth(0);
                setCalendarYear(prev => prev + 1);
              } else {
                setCalendarMonth(prev => prev + 1);
              }
            }}
            className="hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full p-1 text-on-surface-variant hover:text-on-surface focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="card-minimal rounded-2xl p-lg border border-slate-200/50 dark:border-zinc-800/60">
        <div className="grid grid-cols-7 gap-sm text-center mb-md font-bold text-on-surface-variant text-xs uppercase tracking-wider select-none">
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day, idx) => (
            <div key={idx} className="py-2 bg-slate-100 dark:bg-zinc-800/50 rounded-lg">{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-sm">
          {calendarGrid.map((cell, idx) => {
            const cellDateStr = `${cell.year}-${String(cell.month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`;
            const cellCount = heatmapMap.get(cellDateStr) || 0;
            const isToday = cellDateStr === todayStr;
            const isStreakActive = activeStreakDates.has(cellDateStr) && !cell.isPadding;

            return (
              <div
                key={idx}
                className={`min-h-[85px] p-2.5 rounded-xl flex flex-col justify-between border transition-[border-color] duration-150 ${
                  cell.isPadding 
                    ? 'border-slate-200/20 dark:border-zinc-800/10 opacity-35 bg-slate-100/10 dark:bg-zinc-800/10' 
                    : 'border-slate-200/50 dark:border-zinc-800/40 bg-white/60 dark:bg-zinc-900/60 hover:border-blue-500/50'
                }`}
              >
                <div className="flex justify-between items-start select-none">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono-sm font-semibold text-xs ${
                    isToday ? 'bg-blue-500 text-white font-bold' : 'text-on-surface'
                  }`}>
                    {cell.day}
                  </span>
                </div>
                
                <div className="flex items-center justify-center gap-1 mt-2 min-h-[16px]">
                  {cellCount > 0 && !cell.isPadding && (
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  )}
                  {isStreakActive && (
                    <Flame className="w-3.5 h-3.5 text-orange-500 filter drop-shadow-[0_0_2.5px_rgba(249,115,22,0.35)]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
