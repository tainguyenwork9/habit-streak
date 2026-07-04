import React from 'react';
import {
  Flame,
  Award as AwardIcon,
  BarChart2,
  Calendar,
  Settings,
  ChevronRight,
  Trophy,
  Lock,
  Check
} from 'lucide-react';
import {
  getHabitTheme,
  getHabitIcon,
  getGlowClass,
  getUserRankName,
  formatDate
} from '../utils/helpers.jsx';

export default function DashboardTab({
  user,
  habits,
  filteredHabits,
  todayCompletedCount,
  completionRate,
  currentStreakMax,
  recordStreakMax,
  weeklyStats,
  achievements,
  filter,
  setFilter,
  getDailyQuote,
  handleComplete,
  handleUndo,
  openEditModal,
  setIsAddModalOpen,
  totalContributions,
  monthLabels,
  heatmapWeeks,
  heatmapRowsHeadings,
  getHeatmapColor,
  heatmapMap,
  habitConfetti
}) {
  const userXpCurrent = user ? user.xp % 100 : 0;

  return (
    <div className="max-w-[1280px] w-full mx-auto p-container-margin space-y-md animate-fadeIn relative z-10">
      
      {/* "Today's Progress" Hero Section */}
      <section className="glass-card p-xl border border-blue-500/15 bg-gradient-to-r from-blue-50/20 via-white/50 to-indigo-50/20 dark:from-blue-950/20 dark:via-zinc-900/10 dark:to-indigo-950/20 relative overflow-hidden group shadow-md shadow-blue-500/5">
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-blue-500/10 rounded-full blur-xl pointer-events-none group-hover:scale-110 transition-transform duration-700 will-change-transform"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-lg z-10 relative">
          <div className="space-y-sm flex-1">
            <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] uppercase font-extrabold tracking-wider px-3 py-1 rounded-full border border-blue-500/10 select-none">Bảng điều khiển hàng ngày</span>
            <h2 className="font-display-lg text-headline-lg font-black tracking-tight text-on-surface mt-2.5">
              Chào ngày mới, {user?.name || 'Nguyễn Tài'}! 👋
            </h2>
            <p className="text-on-surface-variant text-sm mt-1">
              Hôm nay bạn còn <span className="font-bold text-blue-500">{habits.length - todayCompletedCount} thói quen</span> cần hoàn thành. Hãy biến mục tiêu thành hành động nhé!
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-xl md:justify-end">
            <div className="text-center bg-white/70 dark:bg-zinc-800/40 border border-slate-200/50 dark:border-zinc-800/30 px-lg py-sm rounded-xl select-none">
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block">Hoàn thành</span>
              <span className="text-headline-md font-bold text-emerald-500">{completionRate}%</span>
            </div>
            <div className="text-center bg-white/70 dark:bg-zinc-800/40 border border-slate-200/50 dark:border-zinc-800/30 px-lg py-sm rounded-xl select-none">
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block">Chuỗi ngày</span>
              <span className="text-headline-md font-bold text-orange-500 flex items-center justify-center gap-xs">
                {currentStreakMax} <Flame className="w-5 h-5 text-orange-500 inline animate-pulse" />
              </span>
            </div>
            <div className="text-center bg-white/70 dark:bg-zinc-800/40 border border-slate-200/50 dark:border-zinc-800/30 px-lg py-sm rounded-xl select-none">
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block">XP Hôm nay</span>
              <span className="text-headline-md font-bold text-blue-600 dark:text-blue-400">+{todayCompletedCount * 15} XP</span>
            </div>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="mt-lg z-10 relative select-none">
          <div className="flex justify-between text-xs text-on-surface-variant mb-1.5 font-semibold">
            <span>Tiến độ thói quen hôm nay</span>
            <span>{todayCompletedCount}/{habits.length} hoàn thành</span>
          </div>
          <div className="w-full bg-slate-200/40 dark:bg-zinc-800/40 h-2.5 rounded-full overflow-hidden border border-slate-300/10 shadow-inner">
            <div
              className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-[width] duration-500 ease-out"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      </section>

      {/* Overview Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter pt-1">
        
        {/* Level & Rank gold-accented Card */}
        {user && (
          <div className="col-span-1 sm:col-span-2 gold-gradient-border p-lg flex items-center justify-between min-h-[135px] border rounded-2xl relative overflow-hidden group shadow-md shadow-yellow-500/5">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-yellow-400/10 rounded-full blur-lg pointer-events-none group-hover:scale-110 transition-transform duration-700 will-change-transform"></div>
            <div className="space-y-sm z-10 relative">
              <div className="flex items-center gap-sm">
                <AwardIcon className="w-5 h-5 text-yellow-500 animate-pulse" />
                <span className="text-[10px] text-yellow-600 font-bold uppercase tracking-wider select-none">Hạng Danh Vọng</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1 tracking-tight">
                {getUserRankName(user.level)}
              </h3>
              <p className="text-xs text-on-surface-variant">
                Còn <span className="font-bold text-yellow-600">{100 - userXpCurrent} XP</span> để lên cấp tiếp theo. <span className="text-emerald-500 font-semibold">Thưởng thăng cấp: +100 XP</span>
              </p>
            </div>
            
            {/* XP Progress Ring */}
            <div className="relative w-20 h-20 flex items-center justify-center select-none z-10">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(234, 179, 8, 0.05)" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#EAB308"
                  strokeWidth="3.5"
                  strokeDasharray={`${userXpCurrent}, 100`}
                  strokeLinecap="round"
                  className="transition-[stroke-dasharray] duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-extrabold text-yellow-600">Lv.{user.level}</span>
              </div>
            </div>
          </div>
        )}

        {/* Record Streak Card */}
        <div className="glass-card p-lg flex flex-col justify-between min-h-[135px]">
          <div>
            <p className="text-on-surface-variant font-label-sm uppercase tracking-wider font-semibold">Chuỗi kỷ lục</p>
            <h3 className="font-display-xl text-display-xl font-bold text-on-surface mt-2 tracking-tight">
              {recordStreakMax} <span className="text-label-md text-on-surface-variant font-normal">Ngày</span>
            </h3>
          </div>
          <p className="text-on-surface-variant font-label-sm mt-2">Dựa trên chuỗi tốt nhất mọi lúc</p>
        </div>

        {/* Dynamic Quote widget */}
        <div className="glass-card p-lg flex flex-col justify-between min-h-[135px] bg-gradient-to-br from-indigo-50/10 to-blue-50/10">
          <span className="text-blue-500 font-bold text-lg select-none">“</span>
          <p className="text-[11px] italic font-medium text-on-surface-variant line-clamp-3 leading-relaxed mt-1 select-none">
            {getDailyQuote()}
          </p>
        </div>
      </section>

      {/* Checklist & Stats Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter pt-1">
        
        {/* Daily checklists list */}
        <div className="lg:col-span-2 space-y-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-headline-md text-headline-md font-bold text-on-surface">Thói quen hôm nay</h3>
            <div className="flex bg-white/70 dark:bg-zinc-800/40 border border-slate-200/50 dark:border-zinc-800/30 p-0.5 rounded-lg shadow-sm">
              <button
                onClick={() => setFilter('all')}
                className={`px-sm py-1 rounded-md text-xs font-semibold transition-[background-color,color,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                  filter === 'all' ? 'bg-white dark:bg-zinc-900 text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Tất cả
              </button>
              <button
                onClick={() => setFilter('todo')}
                className={`px-sm py-1 rounded-md text-xs font-semibold transition-[background-color,color,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                  filter === 'todo' ? 'bg-white dark:bg-zinc-900 text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Chưa xong
              </button>
            </div>
          </div>

          <div className="space-y-base">
            {filteredHabits.length === 0 ? (
              /* Polished Empty State */
              <div className="card-minimal p-xl text-center flex flex-col items-center justify-center space-y-md border border-dashed border-slate-300 dark:border-zinc-800 bg-slate-50/20 dark:bg-zinc-900/10">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-400 dark:text-zinc-500 mb-1">
                  <Calendar className="w-6 h-6 select-none" />
                </div>
                <div className="max-w-xs space-y-1">
                  <h4 className="font-bold text-on-surface text-sm">Chưa có thói quen nào hôm nay</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">Hãy khởi đầu ngày mới bằng việc thiết lập thói quen kỷ luật đầu tiên của bạn.</p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold px-md py-2 btn-premium shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                >
                  Bắt đầu ngay
                </button>
              </div>
            ) : (
              /* Redesigned Premium SaaS Habit Cards */
              filteredHabits.map(habit => {
                const theme = getHabitTheme(habit.emoji);
                const confetti = habitConfetti[habit.id] || [];

                return (
                  <div
                    key={habit.id}
                    className={`relative w-full h-[110px] p-[22px] bg-white dark:bg-zinc-900 rounded-[24px] border border-white/70 dark:border-zinc-800 flex items-center justify-between transition-[transform,box-shadow,opacity] duration-300 hover:-translate-y-1 will-change-transform ${
                      habit.completed_today 
                        ? 'opacity-80 shadow-[0_4px_12px_rgba(15,23,42,0.02)]' 
                        : theme.glow
                    }`}
                  >
                    {/* Left icon wrapper */}
                    <div className="flex items-center gap-md flex-1 min-w-0">
                      <button
                        onClick={() => habit.completed_today ? handleUndo(habit.id) : handleComplete(habit.id, habit.emoji)}
                        className={`w-14 h-14 rounded-full flex shrink-0 items-center justify-center transition-[transform,background-color,box-shadow] duration-300 relative group overflow-visible focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none hover:scale-[1.08] will-change-transform ${
                          habit.completed_today ? theme.solid : theme.bg
                        }`}
                      >
                        {/* Confetti particles */}
                        {confetti.map(p => (
                          <div
                            key={p.id}
                            className="confetti-particle"
                            style={{
                              backgroundColor: p.color,
                              '--tx': p.tx,
                              '--ty': p.ty
                            }}
                          />
                        ))}
                        
                        {/* Inner Category Icon */}
                        <div className="transition-transform duration-300 group-hover:scale-[1.08]">
                          {habit.completed_today ? (
                            <Check className="w-6 h-6 stroke-[3px]" />
                          ) : (
                            getHabitIcon(habit.emoji, "w-6 h-6")
                          )}
                        </div>

                        {/* Hover state check indicator */}
                        {!habit.completed_today && (
                          <div className="absolute inset-0 rounded-full bg-black/5 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Check className="w-5 h-5 text-on-surface stroke-[3.5px] opacity-75" />
                          </div>
                        )}
                      </button>

                      {/* Center title stacked, subtitle, and progress bar */}
                      <div className="flex-1 min-w-0 space-y-[6px] pr-md">
                        <div className="flex flex-col">
                          <h4 className={`text-[18px] font-semibold text-on-surface leading-snug truncate ${
                            habit.completed_today ? 'line-through text-slate-400' : ''
                          }`}>
                            {habit.name}
                          </h4>
                          <span className="text-[13px] text-on-surface-variant font-medium mt-0.5 truncate">
                            {habit.goal || "20 min"}
                          </span>
                        </div>
                        
                        {/* Progress bar */}
                        <div className="w-full bg-[#E5E7EB] dark:bg-zinc-700 h-[6px] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-[width] duration-500 ease-out"
                            style={{
                              width: habit.completed_today ? '100%' : '0%',
                              backgroundColor: theme.color
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Right streak layout and Settings trigger */}
                    <div className="flex items-center gap-md pl-md border-l border-slate-100 dark:border-zinc-700">
                      <div className="flex flex-col items-center justify-center text-center select-none min-w-[65px]">
                        <span className="text-[28px] font-bold text-on-surface leading-none tracking-tight">
                          {habit.current_streak}
                        </span>
                        <span className="text-[12px] text-on-surface-variant font-semibold mt-1">
                          day streak
                        </span>
                      </div>
                      
                      <button
                        onClick={() => openEditModal(habit)}
                        className="text-on-surface-variant hover:text-on-surface p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Stats side widget */}
        <div className="space-y-lg">
          <div className="card-minimal p-lg flex flex-col gap-lg h-full">
            <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface flex items-center gap-xs">
              <BarChart2 className="w-5 h-5 text-primary" />
              Tần suất hàng tuần
            </h3>

            {/* Weekly Progress rods */}
            <div className="bg-white/60 dark:bg-zinc-900/60 border border-slate-200/50 dark:border-zinc-800/60 rounded-xl p-md flex flex-col justify-between min-h-[140px]">
              <div className="flex items-end justify-between h-28 px-sm pb-1">
                {weeklyStats.map((day, idx) => (
                  <div key={idx} className="flex flex-col items-center flex-1 group/bar relative">
                    <span className="absolute -top-8 bg-on-surface text-background text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                      {day.rate}%
                    </span>
                    <div
                      className={`w-2.5 rounded-t-full transition-[height,background-color] duration-300 ${
                        idx === 6 ? 'bg-blue-500 shadow-sm shadow-blue-500/10' : 'bg-blue-500/20 group-hover/bar:bg-blue-500/60'
                      }`}
                      style={{ height: `${Math.max(6, day.rate)}%` }}
                    ></div>
                    <span className="text-[10px] text-on-surface-variant mt-2 font-mono-sm">{day.dayName}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements list */}
            <div className="space-y-md">
              <h4 className="font-label-sm text-on-surface-variant uppercase tracking-wider font-bold">Thành tựu gần đây</h4>
              <div className="flex gap-sm">
                {achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center relative group cursor-help transition-[border-color,box-shadow,opacity] duration-200 ${
                      ach.unlocked 
                        ? `bg-white dark:bg-zinc-900 text-blue-500 border-slate-300 dark:border-zinc-700 shadow-sm ${getGlowClass(ach.id)}` 
                        : 'border-slate-200/50 dark:border-zinc-800/30 opacity-30 grayscale'
                    }`}
                  >
                    {ach.unlocked ? (
                      <Trophy className="w-[18px] h-[18px] text-blue-500" />
                    ) : (
                      <Lock className="w-[18px] h-[18px] text-on-surface-variant/40" />
                    )}
                    <span className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[10px] p-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20 shadow-md">
                      {ach.title} {ach.unlocked ? '(Đã mở)' : '(Đang khóa)'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap Section */}
      <section className="card-minimal px-lg py-xl space-y-lg border border-slate-200/50 dark:border-zinc-800/60">
        <div className="flex items-center justify-between pb-sm border-b border-slate-200/40 dark:border-zinc-800/40 mb-2">
          <h3 className="text-headline-sm font-bold text-on-surface">
            {totalContributions} contributions in the last year
          </h3>
          <div className="flex items-center gap-xs text-[12px] text-on-surface-variant hover:underline cursor-pointer select-none">
            Contribution settings <ChevronRight className="w-4 h-4 rotate-90" />
          </div>
        </div>

        <div className="overflow-x-auto pb-md">
          {/* Months header labels row */}
          <div className="relative h-5 text-[11px] text-on-surface-variant font-mono-sm mb-2 ml-10 w-full min-w-max select-none">
            {monthLabels.map((label, lIdx) => (
              <span
                key={lIdx}
                className="absolute"
                style={{ left: `${label.index * 18}px` }}
              >
                {label.text}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            {/* Row headers Mon, Wed, Fri */}
            <div className="flex flex-col justify-between py-0.5 text-[11px] text-on-surface-variant font-mono-sm pr-2 w-8 text-right select-none">
              {heatmapRowsHeadings.map((head, idx) => (
                <div key={idx} className="h-3.5 leading-none flex items-center justify-end">{head}</div>
              ))}
            </div>
            
            {/* Grid cells */}
            <div className="flex gap-[3px] min-w-max">
              {heatmapWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((date, dIdx) => {
                    const dateString = formatDate(date);
                    const isFuture = date > new Date();
                    const completedCount = heatmapMap.get(dateString) || 0;
                    const cellColor = isFuture ? 'bg-transparent border border-slate-200/20 dark:border-zinc-800/20' : getHeatmapColor(dateString);
                    
                    return (
                      <div
                        key={dIdx}
                        className={`w-3.5 h-3.5 rounded ${cellColor} hover:ring-2 hover:ring-primary transition-[box-shadow] duration-150 cursor-pointer group relative`}
                      >
                        {!isFuture && (
                          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none shadow-sm">
                            {dateString}: {completedCount} thói quen
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap footer */}
        <div className="flex justify-between items-center text-[12px] text-on-surface-variant pt-3 border-t border-slate-200/40 dark:border-zinc-800/40 mt-2 select-none">
          <a
            href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-graphs-on-your-profile/managing-contribution-graphs-on-your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline flex items-center gap-xs"
          >
            Learn how we count contributions
          </a>
          <div className="flex items-center gap-xs">
            <span>Less</span>
            <div className="flex gap-[3px]">
              <div className="w-3.5 h-3.5 rounded bg-slate-200/50 dark:bg-zinc-800/60 border border-slate-300/10"></div>
              <div className="w-3.5 h-3.5 rounded bg-emerald-500/20"></div>
              <div className="w-3.5 h-3.5 rounded bg-emerald-500/40"></div>
              <div className="w-3.5 h-3.5 rounded bg-emerald-500/70"></div>
              <div className="w-3.5 h-3.5 rounded bg-emerald-500"></div>
            </div>
            <span>More</span>
          </div>
        </div>
      </section>
    </div>
  );
}
