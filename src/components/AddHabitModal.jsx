import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AddHabitModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [emoji, setEmoji] = useState('🏃');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, goal, emoji });
    setName('');
    setGoal('');
    setEmoji('🏃');
  };

  return (
    <div className="fixed inset-0 bg-slate-900/15 backdrop-blur-sm flex items-center justify-center z-50 p-md animate-fadeIn">
      <div className="glass-card w-full max-w-md p-lg border border-slate-200/50 dark:border-zinc-800/60 space-y-lg relative animate-scaleUp">
        <button
          onClick={onClose}
          type="button"
          className="absolute top-md right-md text-on-surface-variant hover:bg-slate-100 dark:hover:bg-zinc-850 rounded-full p-1 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Thêm thói quen mới</h3>

        <form onSubmit={handleSubmit} className="space-y-md">
          <div>
            <label className="block text-xs uppercase font-bold text-on-surface-variant mb-1 select-none">Tên thói quen</label>
            <input
              type="text"
              required
              placeholder="Ví dụ: Chạy bộ, Đọc sách..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 rounded-lg px-md py-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-bold text-on-surface-variant mb-1 select-none">Mục tiêu / Mô tả</label>
            <input
              type="text"
              required
              placeholder="Ví dụ: 5km mỗi sáng, 30 trang..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 rounded-lg px-md py-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-bold text-on-surface-variant mb-1 select-none">Biểu tượng cảm xúc (Emoji)</label>
            <div className="flex gap-sm flex-wrap select-none">
              {['🏃', '📚', '💧', '🛏', '🧘', '💻', '🥦', '✍️'].map(emojiItem => (
                <button
                  key={emojiItem}
                  type="button"
                  onClick={() => setEmoji(emojiItem)}
                  className={`text-2xl w-10 h-10 rounded-lg border flex items-center justify-center hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                    emoji === emojiItem ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/30' : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                  }`}
                >
                  {emojiItem}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-md flex justify-end gap-md">
            <button
              type="button"
              onClick={onClose}
              className="px-lg py-sm btn-premium border border-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors text-xs font-semibold focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white font-label-md px-lg py-sm btn-premium hover:bg-blue-600 transition-colors shadow-sm text-xs font-semibold focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
            >
              Lưu thói quen
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
