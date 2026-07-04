import express from 'express';
import { getPool } from '../config/db.js';

const router = express.Router();

// GET /api/achievements - Get achievements
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    // Retrieve maximum record streak across all habits
    const [rows] = await pool.query('SELECT MAX(record_streak) as max_streak FROM habits WHERE is_active = 1');
    const maxStreak = rows[0].max_streak || 0;

    // Define standard achievements
    const achievements = [
      {
        id: 'first_week',
        title: 'Tuần đầu tiên',
        description: 'Đạt chuỗi kỷ lục 7 ngày cho bất kỳ thói quen nào.',
        icon: 'military_tech',
        theme: 'border-primary text-primary',
        requiredStreak: 7,
        unlocked: maxStreak >= 7
      },
      {
        id: 'one_month',
        title: 'Một tháng kiên trì',
        description: 'Đạt chuỗi kỷ lục 30 ngày cho bất kỳ thói quen nào.',
        icon: 'workspace_premium',
        theme: 'border-tertiary text-tertiary',
        requiredStreak: 30,
        unlocked: maxStreak >= 30
      },
      {
        id: 'super_habit',
        title: 'Siêu cấp',
        description: 'Đạt chuỗi kỷ lục 60 ngày cho bất kỳ thói quen nào.',
        icon: 'stars',
        theme: 'border-secondary text-secondary',
        requiredStreak: 60,
        unlocked: maxStreak >= 60
      },
      {
        id: 'hundred_days',
        title: 'Trăm ngày rực rỡ',
        description: 'Đạt chuỗi kỷ lục 100 ngày cho bất kỳ thói quen nào.',
        icon: 'lock',
        theme: 'border-white/10 text-on-surface-variant',
        requiredStreak: 100,
        unlocked: maxStreak >= 100
      }
    ];

    res.json({ achievements, maxStreak });
  } catch (error) {
    console.error('Error fetching achievements:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
