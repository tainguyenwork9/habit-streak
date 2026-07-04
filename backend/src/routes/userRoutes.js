import express from 'express';
import { getPool } from '../config/db.js';

const router = express.Router();

// GET /api/user - Get user profile
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM users WHERE id = 1');
    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT /api/user - Update user profile name
router.put('/', async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }

  try {
    const pool = getPool();
    await pool.query('UPDATE users SET name = ? WHERE id = 1', [name.trim()]);
    const [rows] = await pool.query('SELECT * FROM users WHERE id = 1');
    res.json(rows[0]);
  } catch (error) {
    console.error('Error updating user name:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
