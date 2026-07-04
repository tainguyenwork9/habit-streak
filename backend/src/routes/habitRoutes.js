import express from 'express';
import { getPool, recalculateHabitStreaks } from '../config/db.js';

const router = express.Router();

// GET /api/habits - Get habits for today
router.get('/', async (req, res) => {
  const { today } = req.query; // YYYY-MM-DD format from client
  if (!today) {
    return res.status(400).json({ error: 'Today date is required (YYYY-MM-DD)' });
  }

  try {
    const pool = getPool();
    // Query habits along with completion status for 'today'
    const query = `
      SELECT h.*, 
             IF(hl.id IS NOT NULL, 1, 0) as completed_today
      FROM habits h
      LEFT JOIN habit_logs hl ON h.id = hl.habit_id AND hl.completed_date = ?
      WHERE h.is_active = 1
    `;
    const [rows] = await pool.query(query, [today]);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching habits:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// POST /api/habits - Add a habit
router.post('/', async (req, res) => {
  const { name, goal, emoji } = req.body;
  if (!name || !goal) {
    return res.status(400).json({ error: 'Name and goal are required' });
  }

  try {
    const pool = getPool();
    const emojiVal = emoji || '🔥';
    const [result] = await pool.query(
      'INSERT INTO habits (user_id, name, goal, emoji) VALUES (1, ?, ?, ?)',
      [name, goal, emojiVal]
    );
    
    const [newHabit] = await pool.query('SELECT *, 0 as completed_today FROM habits WHERE id = ?', [result.insertId]);
    res.status(201).json(newHabit[0]);
  } catch (error) {
    console.error('Error adding habit:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT /api/habits/:id - Edit a habit
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, goal, emoji } = req.body;
  if (!name || !goal) {
    return res.status(400).json({ error: 'Name and goal are required' });
  }

  try {
    const pool = getPool();
    const emojiVal = emoji || '🔥';
    await pool.query(
      'UPDATE habits SET name = ?, goal = ?, emoji = ? WHERE id = ?',
      [name, goal, emojiVal, id]
    );

    const [updated] = await pool.query(
      `SELECT h.*, 
              IF(hl.id IS NOT NULL, 1, 0) as completed_today
       FROM habits h
       LEFT JOIN habit_logs hl ON h.id = hl.habit_id AND hl.completed_date = DATE_FORMAT(NOW(), '%Y-%m-%d')
       WHERE h.id = ?`,
      [id]
    );
    
    if (updated.length === 0) {
      return res.status(404).json({ error: 'Habit not found' });
    }
    res.json(updated[0]);
  } catch (error) {
    console.error('Error updating habit:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE /api/habits/:id - Delete a habit
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const pool = getPool();
    await pool.query('DELETE FROM habits WHERE id = ?', [id]);
    res.json({ message: 'Habit deleted successfully' });
  } catch (error) {
    console.error('Error deleting habit:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// POST /api/habits/:id/complete - Complete a habit
router.post('/:id/complete', async (req, res) => {
  const { id } = req.params;
  const { date } = req.body; // YYYY-MM-DD format
  if (!date) {
    return res.status(400).json({ error: 'Date is required (YYYY-MM-DD)' });
  }

  try {
    const pool = getPool();
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // 1. Insert completion log
      await connection.query(
        'INSERT IGNORE INTO habit_logs (habit_id, completed_date) VALUES (?, ?)',
        [id, date]
      );

      // 2. Recalculate streaks
      await recalculateHabitStreaks(connection, id, date);

      // 3. Award XP (+15 XP)
      const [userRows] = await connection.query('SELECT xp, level FROM users WHERE id = 1');
      const newXp = userRows[0].xp + 15;
      const newLevel = Math.floor(newXp / 100) + 1;
      const levelUp = newLevel > userRows[0].level;

      await connection.query(
        'UPDATE users SET xp = ?, level = ? WHERE id = 1',
        [newXp, newLevel]
      );

      await connection.commit();

      // Return updated habit and user state
      const [habitRows] = await connection.query(
        'SELECT *, 1 as completed_today FROM habits WHERE id = ?',
        [id]
      );

      res.json({
        habit: habitRows[0],
        user: { id: 1, xp: newXp, level: newLevel },
        levelUp
      });
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error completing habit:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// POST /api/habits/:id/undo - Undo habit completion
router.post('/:id/undo', async (req, res) => {
  const { id } = req.params;
  const { date } = req.body; // YYYY-MM-DD format
  if (!date) {
    return res.status(400).json({ error: 'Date is required (YYYY-MM-DD)' });
  }

  try {
    const pool = getPool();
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // 1. Delete completion log
      await connection.query(
        'DELETE FROM habit_logs WHERE habit_id = ? AND completed_date = ?',
        [id, date]
      );

      // 2. Recalculate streaks
      await recalculateHabitStreaks(connection, id, date);

      // 3. Deduct XP (-15 XP)
      const [userRows] = await connection.query('SELECT xp, level FROM users WHERE id = 1');
      const newXp = Math.max(0, userRows[0].xp - 15);
      const newLevel = Math.floor(newXp / 100) + 1;

      await connection.query(
        'UPDATE users SET xp = ?, level = ? WHERE id = 1',
        [newXp, newLevel]
      );

      await connection.commit();

      // Return updated habit and user state
      const [habitRows] = await connection.query(
        'SELECT *, 0 as completed_today FROM habits WHERE id = ?',
        [id]
      );

      res.json({
        habit: habitRows[0],
        user: { id: 1, xp: newXp, level: newLevel }
      });
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error undoing habit completion:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
