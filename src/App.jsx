import React, { useState, useEffect, useMemo } from 'react';
import {
  Bell,
  Sun,
  Moon,
  Plus,
  Flame,
  LayoutGrid,
  Calendar as CalendarIcon,
  BarChart2,
  Trophy,
  Settings as SettingsIcon,
  Check,
  Award
} from 'lucide-react';

import AddHabitModal from './components/AddHabitModal.jsx';
import EditHabitModal from './components/EditHabitModal.jsx';
import DashboardTab from './components/DashboardTab.jsx';
import CalendarTab from './components/CalendarTab.jsx';
import StatsTab from './components/StatsTab.jsx';
import AchievementsTab from './components/AchievementsTab.jsx';
import HabitsTab from './components/HabitsTab.jsx';
import SettingsTab from './components/SettingsTab.jsx';

import { api } from './services/api.js';
import {
  MOTIVATIONAL_QUOTES,
  getLocalTodayString,
  getHabitTheme,
  getHeatmapGridDates,
  formatDate
} from './utils/helpers.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [habits, setHabits] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [heatmapLogs, setHeatmapLogs] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [filter, setFilter] = useState('all'); // all, todo
  
  // Theme state: defaults to light theme (false)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedHabitForEdit, setSelectedHabitForEdit] = useState(null);
  
  // Custom dialog modals
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [habitIdToDelete, setHabitIdToDelete] = useState(null);

  // User edit states
  const [editName, setEditName] = useState('');
  const [successToast, setSuccessToast] = useState('');

  // Gamification notifications & confetti particles
  const [levelUpToast, setLevelUpToast] = useState({ show: false, level: 0 });
  const [xpToast, setXpToast] = useState({ show: false, amount: 0 });
  const [habitConfetti, setHabitConfetti] = useState({}); // { [habitId]: particles }

  // Today tracker
  const todayStr = getLocalTodayString();

  // Get quote
  const getDailyQuote = () => {
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash += todayStr.charCodeAt(i);
    }
    const index = hash % MOTIVATIONAL_QUOTES.length;
    return MOTIVATIONAL_QUOTES[index];
  };

  // Load user data, habits, stats
  const fetchData = async () => {
    try {
      const userData = await api.fetchUser();
      setUser(userData);
      setEditName(userData.name);

      const habitsData = await api.fetchHabits(todayStr);
      setHabits(habitsData);

      const weeklyData = await api.fetchWeeklyStats(todayStr);
      setWeeklyStats(weeklyData);

      const heatmapData = await api.fetchHeatmapLogs(todayStr);
      setHeatmapLogs(heatmapData);

      const achievementsData = await api.fetchAchievements();
      setAchievements(achievementsData.achievements);
    } catch (err) {
      console.error('Error fetching API data:', err);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Theme toggle side effects
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Trigger confetti burst
  const triggerConfetti = (habitId, emoji) => {
    const theme = getHabitTheme(emoji);
    const particles = [];
    
    // Generate 18 particles shooting outwards
    for (let i = 0; i < 18; i++) {
      const angle = (i * 20 + Math.random() * 15) * (Math.PI / 180);
      const distance = 40 + Math.random() * 45;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      
      particles.push({
        id: i,
        color: theme.color,
        tx: `${tx}px`,
        ty: `${ty}px`
      });
    }

    setHabitConfetti(prev => ({
      ...prev,
      [habitId]: particles
    }));

    // Clear particles after 800ms
    setTimeout(() => {
      setHabitConfetti(prev => {
        const copy = { ...prev };
        delete copy[habitId];
        return copy;
      });
    }, 800);
  };

  // Handle Complete habit
  const handleComplete = async (habitId, emoji) => {
    // Trigger confetti
    triggerConfetti(habitId, emoji);

    try {
      const data = await api.completeHabit(habitId, todayStr);
      setUser(prev => ({
        ...prev,
        xp: data.user.xp,
        level: data.user.level
      }));
      
      setXpToast({ show: true, amount: 15 });
      setTimeout(() => setXpToast({ show: false, amount: 0 }), 2000);

      if (data.levelUp) {
        setLevelUpToast({ show: true, level: data.user.level });
        setTimeout(() => setLevelUpToast({ show: false, level: 0 }), 4000);
      }

      fetchData();
    } catch (error) {
      console.error('Failed to complete habit:', error);
    }
  };

  // Handle Undo habit completion
  const handleUndo = async (habitId) => {
    try {
      const data = await api.undoHabit(habitId, todayStr);
      setUser(prev => ({
        ...prev,
        xp: data.user.xp,
        level: data.user.level
      }));

      setXpToast({ show: true, amount: -15 });
      setTimeout(() => setXpToast({ show: false, amount: 0 }), 2000);

      fetchData();
    } catch (error) {
      console.error('Failed to undo habit:', error);
    }
  };

  // Add new habit
  const handleAddHabit = async ({ name, goal, emoji }) => {
    try {
      await api.addHabit({ name, goal, emoji });
      setIsAddModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Failed to add habit:', error);
    }
  };

  // Open Edit Modal
  const openEditModal = (habit) => {
    setSelectedHabitForEdit(habit);
    setIsEditModalOpen(true);
  };

  // Edit habit
  const handleEditHabit = async ({ id, name, goal, emoji }) => {
    try {
      await api.editHabit(id, { name, goal, emoji });
      setIsEditModalOpen(false);
      setSelectedHabitForEdit(null);
      fetchData();
    } catch (error) {
      console.error('Failed to edit habit:', error);
    }
  };

  // Update user display name
  const handleUpdateName = async (e) => {
    e.preventDefault();
    if (!editName.trim()) return;
    try {
      const updatedUser = await api.updateUser(editName);
      setUser(updatedUser);
      setSuccessToast('Cập nhật tên hiển thị thành công!');
      setTimeout(() => setSuccessToast(''), 3000);
    } catch (error) {
      console.error('Failed to update name:', error);
    }
  };

  // Delete habit trigger via React Modal
  const confirmDeleteHabit = (habitId) => {
    setHabitIdToDelete(habitId);
  };

  const executeDeleteHabit = async () => {
    if (!habitIdToDelete) return;
    try {
      await api.deleteHabit(habitIdToDelete);
      setHabitIdToDelete(null);
      setIsEditModalOpen(false);
      setSelectedHabitForEdit(null);
      fetchData();
    } catch (error) {
      console.error('Failed to delete habit:', error);
    }
  };

  // Reset database execution
  const executeResetAllData = async () => {
    try {
      await api.resetDatabase();
      setIsResetConfirmOpen(false);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  // Calendar Month Navigation
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  
  const calendarGrid = useMemo(() => {
    const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
    const firstDayIndex = new Date(calendarYear, calendarMonth, 1).getDay();
    const shiftedFirstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const prevMonthDays = getDaysInMonth(calendarYear, calendarMonth - 1);
    const grid = [];
    
    for (let i = shiftedFirstDayIndex - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const m = calendarMonth === 0 ? 11 : calendarMonth - 1;
      const y = calendarMonth === 0 ? calendarYear - 1 : calendarYear;
      grid.push({ day: d, month: m, year: y, isPadding: true });
    }
    
    for (let d = 1; d <= daysInMonth; d++) {
      grid.push({ day: d, month: calendarMonth, year: calendarYear, isPadding: false });
    }
    
    const totalCells = grid.length > 35 ? 42 : 35;
    const nextDaysNeeded = totalCells - grid.length;
    for (let d = 1; d <= nextDaysNeeded; d++) {
      const m = calendarMonth === 11 ? 0 : calendarMonth + 1;
      const y = calendarMonth === 11 ? calendarYear + 1 : calendarYear;
      grid.push({ day: d, month: m, year: y, isPadding: true });
    }
    
    return grid;
  }, [calendarYear, calendarMonth]);

  // Stats helpers
  const currentStreakMax = habits.length > 0 ? Math.max(...habits.map(h => h.current_streak)) : 0;
  const recordStreakMax = habits.length > 0 ? Math.max(...habits.map(h => h.record_streak)) : 0;
  const todayCompletedCount = habits.filter(h => h.completed_today === 1).length;
  const todayTotalCount = habits.length;
  const completionRate = todayTotalCount > 0 ? Math.round((todayCompletedCount / todayTotalCount) * 100) : 0;

  // Filter habits for the list
  const filteredHabits = habits.filter(h => {
    if (filter === 'todo') return h.completed_today === 0;
    return true;
  });

  // Heatmap helper calculations
  const heatmapWeeks = useMemo(() => getHeatmapGridDates(), []);
  
  const heatmapMap = useMemo(() => {
    const map = new Map();
    heatmapLogs.forEach(log => {
      map.set(log.date, log.count);
    });
    return map;
  }, [heatmapLogs]);

  const getHeatmapColor = (dateStr) => {
    const count = heatmapMap.get(dateStr) || 0;
    if (count === 0) return 'bg-slate-200/50 dark:bg-zinc-800/60 border border-slate-300/10 dark:border-zinc-700/10';
    if (count === 1) return 'bg-emerald-500/20 border border-transparent';
    if (count === 2) return 'bg-emerald-500/40 border border-transparent';
    if (count === 3) return 'bg-emerald-500/70 border border-transparent';
    return 'bg-emerald-500 border border-transparent';
  };

  const heatmapRowsHeadings = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

  // Active streak dates calculation
  const activeStreakDates = useMemo(() => {
    const streakDates = new Set();
    if (currentStreakMax <= 0) return streakDates;
    
    const dateSet = new Set(heatmapLogs.map(l => l.date));
    let startDayStr = null;

    if (dateSet.has(todayStr)) {
      startDayStr = todayStr;
    } else {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = formatDate(yesterday);
      if (dateSet.has(yesterdayStr)) {
        startDayStr = yesterdayStr;
      }
    }
    
    if (startDayStr) {
      let curr = new Date(startDayStr);
      for (let i = 0; i < currentStreakMax; i++) {
        streakDates.add(formatDate(curr));
        curr.setDate(curr.getDate() - 1);
      }
    }
    return streakDates;
  }, [currentStreakMax, heatmapLogs, todayStr]);

  const monthLabels = useMemo(() => {
    const labels = [];
    let lastMonth = -1;
    
    heatmapWeeks.forEach((week, wIdx) => {
      const midDate = week[3];
      const month = midDate.getMonth();
      
      if (month !== lastMonth) {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        labels.push({ index: wIdx, text: monthNames[month] });
        lastMonth = month;
      }
    });
    return labels;
  }, [heatmapWeeks]);

  const totalContributions = useMemo(() => {
    return heatmapLogs.reduce((acc, log) => acc + log.count, 0);
  }, [heatmapLogs]);

  // User Profile Progress XP
  const userXpCurrent = user ? user.xp % 100 : 0;

  return (
    <div className="min-h-screen text-on-surface font-body-md relative flex w-full overflow-x-hidden pb-16 sm:pb-0">

      {/* Background image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg.png')" }}
      ></div>
      {/* Semi-transparent overlay for readability */}
      <div className="fixed inset-0 z-0 bg-white/40 dark:bg-zinc-950/80 backdrop-blur-[2px]"></div>

      {/* Background blobs for extra depth */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/5 bg-blob"></div>
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-orange-400/8 dark:bg-orange-600/3 bg-blob" style={{ animationDelay: '-11s' }}></div>
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-purple-400/8 dark:bg-purple-600/3 bg-blob" style={{ animationDelay: '-5s' }}></div>

      {/* Toast Notifications */}
      {levelUpToast.show && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-yellow-500 text-slate-950 font-bold px-6 py-3 rounded-lg shadow-lg z-50 animate-fadeIn border border-yellow-400 flex items-center gap-md">
          <Award className="w-5 h-5 text-slate-950" />
          <div>
            <h4 className="text-sm font-bold">LÊN CẤP MỚI! 🎉</h4>
            <p className="text-xs font-normal">Bạn đã thăng cấp thành Level {levelUpToast.level} Habit Master!</p>
          </div>
        </div>
      )}

      {successToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-blue-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg z-50 animate-fadeIn border border-blue-400 flex items-center gap-md">
          <Check className="w-5 h-5 text-white" />
          <div>
            <h4 className="text-sm font-bold">Thành công!</h4>
            <p className="text-xs font-normal">{successToast}</p>
          </div>
        </div>
      )}

      {/* Floating XP Toast */}
      {xpToast.show && (
        <div className={`fixed bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 ${xpToast.amount > 0 ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'} font-label-md px-5 py-2 rounded-full shadow-md z-50 animate-fadeIn`}>
          {xpToast.amount > 0 ? `+${xpToast.amount} XP` : `${xpToast.amount} XP`}
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="fixed bottom-0 sm:top-0 left-0 w-full sm:w-[80px] h-16 sm:h-screen bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md border-t sm:border-r sm:border-t-0 border-slate-200/50 dark:border-zinc-800/60 flex flex-row sm:flex-col items-center justify-around sm:justify-start sm:py-lg z-35 px-md sm:px-0 shadow-lg sm:shadow-none">
        <div className="hidden sm:flex flex-col items-center mb-xl select-none">
          <h1 className="cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <Flame className="w-8 h-8 text-orange-500 animate-pulse" />
          </h1>
          <span className="text-[9px] text-on-surface-variant uppercase tracking-wider font-extrabold mt-1">S.U</span>
        </div>
        
        <nav className="flex-1 sm:space-y-4 px-2 w-full h-full flex flex-row sm:flex-col items-center justify-around sm:justify-start overflow-hidden sm:overflow-visible">
          {[
            { id: 'dashboard', icon: <LayoutGrid className="w-[22px] h-[22px]" />, label: 'Dashboard' },
            { id: 'habits', icon: <Flame className="w-[22px] h-[22px]" />, label: 'My Habits' },
            { id: 'calendar', icon: <CalendarIcon className="w-[22px] h-[22px]" />, label: 'Calendar' },
            { id: 'statistics', icon: <BarChart2 className="w-[22px] h-[22px]" />, label: 'Statistics' },
            { id: 'achievements', icon: <Trophy className="w-[22px] h-[22px]" />, label: 'Achievements' },
            { id: 'settings', icon: <SettingsIcon className="w-[22px] h-[22px]" />, label: 'Settings' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-[14px] transition-[background-color,color,box-shadow] duration-200 group relative focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                activeTab === tab.id
                  ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 font-semibold border border-blue-500/15 shadow-sm shadow-blue-500/5'
                  : 'text-on-surface-variant hover:bg-slate-100 hover:text-on-surface dark:hover:bg-zinc-800'
              }`}
            >
              {tab.icon}
              
              {/* Tooltip */}
              <span className="hidden sm:block absolute left-16 bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[11px] font-semibold px-2.5 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                {tab.label}
              </span>
            </button>
          ))}
        </nav>

        {user && (
          <div className="hidden sm:flex mt-auto py-lg justify-center border-t border-slate-200/50 dark:border-zinc-800/60 w-full relative group">
            <img
              className="w-9 h-9 rounded-full object-cover border border-slate-300 hover:scale-105 transition-transform cursor-pointer"
              src={user.avatar_url}
              alt={user.name}
            />
            <span className="absolute bottom-6 left-16 bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[11px] font-semibold px-2.5 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
              {user.name} (Cấp {user.level})
            </span>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <main className="ml-0 pb-20 sm:pb-0 sm:ml-[80px] flex-1 min-h-screen overflow-y-auto relative flex flex-col z-10">
        
        {/* TopAppBar */}
        <header className="sticky top-0 w-full z-35 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md border-b border-slate-200/50 dark:border-zinc-800/60 flex justify-between items-center px-4 sm:px-xl py-2 sm:py-md">
          {user && (
            <div className="z-10 min-w-0">
              <h2 className="font-headline-md text-sm sm:text-headline-md font-bold tracking-tight text-on-surface truncate">Xin chào, {user.name}</h2>
              <p className="hidden sm:block text-on-surface-variant text-label-sm mt-0.5">Duy trì thói quen để làm chủ sự nhất quán.</p>
            </div>
          )}
          
          <div className="flex items-center gap-sm sm:gap-md z-10 shrink-0">
            {user && (
              <div className="hidden sm:flex flex-col items-end mr-sm">
                <span className="text-xs font-semibold text-on-surface-variant">Cấp độ {user.level} • {userXpCurrent}/100 XP</span>
                <div className="w-24 bg-slate-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-1 border border-slate-300/10">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${userXpCurrent}%` }}></div>
                </div>
              </div>
            )}
            <button className="hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg p-2 transition-colors active:scale-95 border border-slate-200/50 dark:border-zinc-800/30 text-on-surface-variant hover:text-on-surface focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none">
              <Bell className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg p-2 transition-colors active:scale-95 border border-slate-200/50 dark:border-zinc-800/30 text-on-surface-variant hover:text-on-surface focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="hidden sm:block h-6 w-[1px] bg-slate-200 dark:bg-zinc-800 mx-1"></div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-label-md px-2.5 sm:px-md py-1.5 sm:py-sm btn-premium flex items-center gap-1 shadow-sm hover:scale-[1.02] border border-blue-600/10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span className="hidden sm:inline text-xs">Thêm thói quen</span>
            </button>
          </div>
        </header>

        {/* Tab Views routers */}
        {activeTab === 'dashboard' && (
          <DashboardTab
            user={user}
            habits={habits}
            filteredHabits={filteredHabits}
            todayCompletedCount={todayCompletedCount}
            completionRate={completionRate}
            currentStreakMax={currentStreakMax}
            recordStreakMax={recordStreakMax}
            weeklyStats={weeklyStats}
            achievements={achievements}
            filter={filter}
            setFilter={setFilter}
            getDailyQuote={getDailyQuote}
            handleComplete={handleComplete}
            handleUndo={handleUndo}
            openEditModal={openEditModal}
            setIsAddModalOpen={setIsAddModalOpen}
            totalContributions={totalContributions}
            monthLabels={monthLabels}
            heatmapWeeks={heatmapWeeks}
            heatmapRowsHeadings={heatmapRowsHeadings}
            getHeatmapColor={getHeatmapColor}
            heatmapMap={heatmapMap}
            habitConfetti={habitConfetti}
          />
        )}

        {activeTab === 'habits' && (
          <HabitsTab
            habits={habits}
            setIsAddModalOpen={setIsAddModalOpen}
            openEditModal={openEditModal}
            confirmDeleteHabit={confirmDeleteHabit}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarTab
            calendarMonth={calendarMonth}
            calendarYear={calendarYear}
            setCalendarMonth={setCalendarMonth}
            setCalendarYear={setCalendarYear}
            calendarGrid={calendarGrid}
            heatmapMap={heatmapMap}
            activeStreakDates={activeStreakDates}
            todayStr={todayStr}
          />
        )}

        {activeTab === 'statistics' && (
          <StatsTab
            habits={habits}
            heatmapLogs={heatmapLogs}
            currentStreakMax={currentStreakMax}
            recordStreakMax={recordStreakMax}
          />
        )}

        {activeTab === 'achievements' && (
          <AchievementsTab achievements={achievements} />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            user={user}
            editName={editName}
            setEditName={setEditName}
            handleUpdateName={handleUpdateName}
            setIsResetConfirmOpen={setIsResetConfirmOpen}
            fetchData={fetchData}
          />
        )}

        <footer className="mt-auto py-lg text-center text-xs text-on-surface-variant border-t border-slate-200/30 dark:border-zinc-800/10 relative z-10 select-none">
          &copy; 2026 StreakUp Dashboard &mdash; Developed by <span style={{fontWeight: 600}}>Nguyen Van Tai</span>. All rights reserved.
        </footer>
      </main>

      {/* Custom Delete Confirmation Modal */}
      {habitIdToDelete !== null && (
        <div className="fixed inset-0 bg-slate-900/15 backdrop-blur-sm flex items-center justify-center z-50 p-md animate-fadeIn">
          <div className="glass-card w-full max-w-sm p-lg border border-slate-200/50 dark:border-zinc-800/60 space-y-lg relative animate-scaleUp">
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Xóa thói quen?</h3>
            <p className="text-sm text-on-surface-variant">Bạn có chắc chắn muốn xóa thói quen này? Lịch sử thói quen trong cơ sở dữ liệu sẽ bị xóa hoàn toàn.</p>
            <div className="pt-sm flex justify-end gap-md">
              <button
                type="button"
                onClick={() => setHabitIdToDelete(null)}
                className="px-lg py-sm btn-premium text-xs border border-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={executeDeleteHabit}
                className="bg-red-500 text-white font-label-md px-lg py-sm btn-premium hover:bg-red-600 transition-colors shadow-sm text-xs font-semibold focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Reset Database Confirmation Modal */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 bg-slate-900/15 backdrop-blur-sm flex items-center justify-center z-50 p-md animate-fadeIn">
          <div className="glass-card w-full max-w-sm p-lg border border-slate-200/50 dark:border-zinc-800/60 space-y-lg relative animate-scaleUp">
            <h3 className="font-headline-sm text-headline-sm text-red-500 font-bold">Reset cơ sở dữ liệu?</h3>
            <p className="text-sm text-on-surface-variant">Thao tác này sẽ xóa sạch tất cả thói quen, lịch sử đóng góp và hoàn tác cấp độ XP của bạn về 0. Hành động này không thể hoàn tác.</p>
            <div className="pt-sm flex justify-end gap-md">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                className="px-lg py-sm btn-premium text-xs border border-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={executeResetAllData}
                className="bg-red-500 text-white font-label-md px-lg py-sm btn-premium hover:bg-red-600 transition-colors shadow-sm text-xs font-semibold focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
              >
                Xác nhận reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Habit Glass Modal */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddHabit}
      />

      {/* Edit Habit Glass Modal */}
      <EditHabitModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        habit={selectedHabitForEdit}
        onEdit={handleEditHabit}
        onDeleteTrigger={confirmDeleteHabit}
      />

    </div>
  );
}
