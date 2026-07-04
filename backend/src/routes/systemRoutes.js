import express from 'express';
import { getPool } from '../config/db.js';

const router = express.Router();

// POST /api/reset - Reset all data to 0
router.post('/reset', async (req, res) => {
  try {
    const pool = getPool();
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // 1. Delete all habit logs
      await connection.query('DELETE FROM habit_logs');

      // 2. Delete all habits
      await connection.query('DELETE FROM habits');

      // 3. Reset user to level 1, XP 0
      await connection.query('UPDATE users SET level = 1, xp = 0 WHERE id = 1');

      await connection.commit();
      res.json({ message: 'Reset successfully' });
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error resetting database:', error);
    res.status(500).json({ error: 'Database error during reset' });
  }
});

export default router;
