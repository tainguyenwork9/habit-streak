import React from 'react';
import { Trash2, RefreshCw } from 'lucide-react';

export default function SettingsTab({
  user,
  editName,
  setEditName,
  handleUpdateName,
  setIsResetConfirmOpen,
  fetchData
}) {
  return (
    <div className="max-w-[1280px] w-full mx-auto p-container-margin space-y-xl animate-fadeIn relative z-10">
      <div>
        <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Cài đặt cấu hình</h3>
        <p className="text-on-surface-variant text-label-sm mt-1">Cấu hình hồ sơ và thao tác dữ liệu.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {user && (
          <div className="card-minimal p-lg border border-slate-200/50 dark:border-zinc-800/60 space-y-lg">
            <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">Thông tin hồ sơ</h4>
            
            <div className="flex items-center gap-md select-none">
              <img className="w-14 h-14 rounded-full object-cover border border-slate-300" src={user.avatar_url} alt="" />
              <div>
                <h3 className="text-md font-bold text-on-surface">{user.name}</h3>
                <p className="text-xs text-on-surface-variant">Level {user.level} Habit Master</p>
              </div>
            </div>

            <form onSubmit={handleUpdateName} className="space-y-sm pt-md border-t border-slate-200/50 dark:border-zinc-800/60">
              <div>
                <label className="block text-xs text-on-surface-variant font-bold uppercase mb-1">Tên hiển thị</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/50 rounded-lg px-md py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-on-surface text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white font-label-md px-lg py-1.5 btn-premium text-xs font-semibold shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none mt-2"
              >
                Lưu thay đổi
              </button>
            </form>
          </div>
        )}

        <div className="card-minimal p-lg border border-slate-200/50 dark:border-zinc-800/60 space-y-lg">
          <h4 className="font-headline-sm text-headline-sm font-bold text-red-500">Quản lý dữ liệu hệ thống</h4>
          <p className="text-xs text-on-surface-variant">Thao tác cấu hình nâng cao cho tài khoản.</p>
          
          <div className="space-y-md pt-md border-t border-slate-200/50 dark:border-zinc-800/60 flex flex-col">
            <button
              onClick={() => setIsResetConfirmOpen(true)}
              className="bg-[#EF4444] hover:bg-red-600 text-white font-label-md px-lg py-sm btn-premium flex justify-between items-center text-sm font-semibold shadow-sm focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
            >
              <span>Reset tất cả dữ liệu thói quen</span>
              <Trash2 className="w-5 h-5 select-none" />
            </button>

            <button
              onClick={fetchData}
              className="bg-white/60 dark:bg-zinc-800/40 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-850 text-on-surface font-label-md px-lg py-sm btn-premium flex justify-between items-center text-sm font-semibold shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
            >
              <span>Làm mới & Đồng bộ cơ sở dữ liệu</span>
              <RefreshCw className="w-5 h-5 select-none" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
