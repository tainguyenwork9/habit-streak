import express from 'express';
import { getPool, formatDate } from '../config/db.js';

const router = express.Router();

// GET /api/stats/heatmap - Get 365-day contribution heatmap logs
router.get('/heatmap', async (req, res) => {
  const { today } = req.query; // YYYY-MM-DD
  if (!today) {
    return res.status(400).json({ error: 'Today date is required (YYYY-MM-DD)' });
  }

  try {
    const pool = getPool();
    const query = `
      SELECT DATE_FORMAT(completed_date, '%Y-%m-%d') as date, COUNT(*) as count 
      FROM habit_logs 
      WHERE completed_date >= DATE_SUB(?, INTERVAL 365 DAY) 
      GROUP BY completed_date
    `;
    const [rows] = await pool.query(query, [today]);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching heatmap stats:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// GET /api/stats/weekly - Get weekly stats (last 7 days percentages)
router.get('/weekly', async (req, res) => {
  const { today } = req.query; // YYYY-MM-DD
  if (!today) {
    return res.status(400).json({ error: 'Today date is required (YYYY-MM-DD)' });
  }

  try {
    const pool = getPool();
    
    // 1. Get completion counts grouped by date for the last 7 days
    const queryLogs = `
      SELECT DATE_FORMAT(completed_date, '%Y-%m-%d') as date, COUNT(*) as completed_count
      FROM habit_logs
      WHERE completed_date BETWEEN DATE_SUB(?, INTERVAL 6 DAY) AND ?
      GROUP BY completed_date
    `;
    const [logs] = await pool.query(queryLogs, [today, today]);

    // 2. Get active habits count
    const [habits] = await pool.query('SELECT COUNT(*) as count FROM habits WHERE is_active = 1');
    const totalHabits = habits[0].count;

    // 3. Construct last 7 days dates list
    const weeklyData = [];
    const dateObj = new Date(today);
    const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(dateObj);
      d.setDate(dateObj.getDate() - i);
      const dateStr = formatDate(d);
      
      const matchedLog = logs.find(l => l.date === dateStr);
      const completedCount = matchedLog ? matchedLog.completed_count : 0;
      
      // Calculate rate percentage
      const rate = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;
      
      weeklyData.push({
        date: dateStr,
        dayName: dayNames[d.getDay()],
        completedCount,
        totalCount: totalHabits,
        rate
      });
    }

    res.json(weeklyData);
  } catch (error) {
    console.error('Error fetching weekly stats:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
