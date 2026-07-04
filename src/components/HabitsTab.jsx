import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
import { getHabitTheme, getHabitIcon } from '../utils/helpers.jsx';

export default function HabitsTab({
  habits,
  setIsAddModalOpen,
  openEditModal,
  confirmDeleteHabit
}) {
  return (
    <div className="max-w-[1280px] w-full mx-auto p-container-margin space-y-lg animate-fadeIn relative z-10">
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-zinc-800/60 pb-md">
        <div>
          <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Thói quen của tôi</h3>
          <p className="text-on-surface-variant text-label-sm mt-1">Cấu hình chi tiết các mục tiêu thói quen cá nhân.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-label-md px-lg py-sm btn-premium flex items-center shadow-sm hover:scale-[1.02] border border-blue-600/10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
        >
          Tạo thói quen mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
        {habits.map(habit => {
          const theme = getHabitTheme(habit.emoji);
          return (
            <div key={habit.id} className={`card-minimal p-lg flex flex-col justify-between min-h-[160px] border ${theme.glow}`}>
              <div className="space-y-md">
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold ${theme.bg}`}>
                    {getHabitIcon(habit.emoji, "w-5 h-5")}
                  </div>
                  <div className="flex gap-sm">
                    <button
                      onClick={() => openEditModal(habit)}
                      className="text-on-surface-variant hover:text-blue-500 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                    >
                      <Edit3 className="w-[18px] h-[18px]" />
                    </button>
                    <button
                      onClick={() => confirmDeleteHabit(habit.id)}
                      className="text-on-surface-variant hover:text-red-500 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                    >
                      <Trash2 className="w-[18px] h-[18px]" />
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">{habit.name}</h4>
                  <p className="text-on-surface-variant text-xs mt-1">{habit.goal}</p>
                </div>
              </div>

              <div className="pt-md border-t border-slate-200/50 dark:border-zinc-800/60 flex justify-between text-xs font-semibold text-on-surface-variant mt-md">
                <div>
                  <span className="text-[10px] text-on-surface-variant/70 uppercase select-none">Chuỗi hiện tại</span>
                  <p className="text-sm font-bold text-emerald-500 mt-0.5">{habit.current_streak} ngày</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-on-surface-variant/70 uppercase select-none">Chuỗi kỷ lục</span>
                  <p className="text-sm font-bold text-yellow-600 mt-0.5">{habit.record_streak} ngày</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
