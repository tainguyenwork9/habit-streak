import React from 'react';
import {
  Dumbbell,
  BookOpen,
  Droplet,
  Heart,
  HelpCircle
} from 'lucide-react';

export const MOTIVATIONAL_QUOTES = [
  "Sự kiên trì chính là chiếc chìa khóa mở cánh cửa dẫn đến thành công.",
  "Thành công không phải là ngẫu nhiên, đó là kết quả của sự chuẩn bị và hành động nhất quán.",
  "Kỷ luật là cầu nối giữa mục tiêu định hình và thành tựu gặt hái.",
  "Chúng ta là những gì chúng ta lặp đi lặp lại. Sự xuất sắc là một thói quen, không phải hành động nhất thời.",
  "Hành trình vạn dặm bắt đầu từ một bước chân nhỏ. Hãy kiên định tiến lên.",
  "Mỗi ngày hoàn thành mục tiêu nhỏ là thêm một bước tiến gần hơn tới ước mơ của bạn.",
  "Năng lực đưa bạn bắt đầu, thói quen tốt giúp bạn đi xa. Hãy kiên trì duy trì.",
  "Bạn của ngày mai được định hình bởi những thói quen bạn xây dựng ngày hôm nay."
];

// Helper to format date in client local time YYYY-MM-DD
export const getLocalTodayString = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const formatDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// Map emoji to Lucide vector icon
export const getHabitIcon = (emoji, className = "w-6 h-6") => {
  if (emoji === '🏃' || emoji === '🔥') return <Dumbbell className={className} />;
  if (emoji === '📚') return <BookOpen className={className} />;
  if (emoji === '💧') return <Droplet className={className} />;
  if (emoji === '🧘' || emoji === '🛏') return <Heart className={className} />;
  return <HelpCircle className={className} />;
};

// Category theme color mapper based on user specifications
export const getHabitTheme = (emoji) => {
  if (emoji === '🏃' || emoji === '🔥') {
    return {
      glow: 'shadow-[0_12px_40px_rgba(255,107,53,0.08),_0_4px_12px_rgba(255,107,53,0.04)] border-white/70 hover:border-orange-500/30 hover:shadow-[0_20px_48px_rgba(255,107,53,0.12),_0_8px_24px_rgba(255,107,53,0.06)]',
      text: 'text-[#E0531F] dark:text-[#FF6B35]',
      bg: 'bg-[#FF6B35]/10 text-[#E0531F] dark:text-[#FF6B35]',
      solid: 'bg-[#E0531F] dark:bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/25',
      color: '#FF6B35'
    };
  }
  if (emoji === '📚') {
    return {
      glow: 'shadow-[0_12px_40px_rgba(52,199,89,0.08),_0_4px_12px_rgba(52,199,89,0.04)] border-white/70 hover:border-green-500/30 hover:shadow-[0_20px_48px_rgba(52,199,89,0.12),_0_8px_24px_rgba(52,199,89,0.06)]',
      text: 'text-[#1E823B] dark:text-[#34C759]',
      bg: 'bg-[#34C759]/10 text-[#1E823B] dark:text-[#34C759]',
      solid: 'bg-[#1E823B] dark:bg-[#34C759] text-white shadow-md shadow-[#34C759]/25',
      color: '#34C759'
    };
  }
  if (emoji === '💧') {
    return {
      glow: 'shadow-[0_12px_40px_rgba(79,142,247,0.08),_0_4px_12px_rgba(79,142,247,0.04)] border-white/70 hover:border-blue-500/30 hover:shadow-[0_20px_48px_rgba(79,142,247,0.12),_0_8px_24px_rgba(79,142,247,0.06)]',
      text: 'text-[#1A67EC] dark:text-[#4F8EF7]',
      bg: 'bg-[#4F8EF7]/10 text-[#1A67EC] dark:text-[#4F8EF7]',
      solid: 'bg-[#1A67EC] dark:bg-[#4F8EF7] text-white shadow-md shadow-[#4F8EF7]/25',
      color: '#4F8EF7'
    };
  }
  if (emoji === '🧘' || emoji === '🛏') {
    return {
      glow: 'shadow-[0_12px_40px_rgba(255,45,85,0.08),_0_4px_12px_rgba(255,45,85,0.04)] border-white/70 hover:border-pink-500/30 hover:shadow-[0_20px_48px_rgba(255,45,85,0.12),_0_8px_24px_rgba(255,45,85,0.06)]',
      text: 'text-[#E01F4F] dark:text-[#FF2D55]',
      bg: 'bg-[#FF2D55]/10 text-[#E01F4F] dark:text-[#FF2D55]',
      solid: 'bg-[#E01F4F] dark:bg-[#FF2D55] text-white shadow-md shadow-[#FF2D55]/25',
      color: '#FF2D55'
    };
  }
  return {
    glow: 'shadow-[0_12px_40px_rgba(99,102,241,0.08),_0_4px_12px_rgba(99,102,241,0.04)] border-white/70 hover:border-indigo-500/30 hover:shadow-[0_20px_48px_rgba(99,102,241,0.12),_0_8px_24px_rgba(99,102,241,0.06)]',
    text: 'text-[#4F46E5] dark:text-[#6366F1]',
    bg: 'bg-[#6366F1]/10 text-[#4F46E5] dark:text-[#6366F1]',
    solid: 'bg-[#4F46E5] dark:bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/25',
    color: '#6366F1'
  };
};

export const getGlowClass = (id) => {
  if (id === 'first_week') return 'glow-blue';
  if (id === 'one_month') return 'glow-amber';
  if (id === 'super_habit') return 'glow-green';
  if (id === 'hundred_days') return 'glow-blue';
  return '';
};

export const getUserRankName = (level) => {
  if (!level) return 'Đồng I';
  if (level < 5) return `Đồng (Bronze)`;
  if (level < 10) return `Bạc (Silver)`;
  if (level < 15) return `Vàng (Gold) Master`;
  return `Bạch Kim (Platinum) Master`;
};

// Generate heatmap dates outside App component to prevent recreation
export const getHeatmapGridDates = () => {
  const dates = [];
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 364);
  
  const startDay = startDate.getDay();
  startDate.setDate(startDate.getDate() - startDay);
  
  const currentDate = new Date(startDate);
  for (let col = 0; col < 53; col++) {
    const week = [];
    for (let row = 0; row < 7; row++) {
      week.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    dates.push(week);
  }
  return dates;
};
