import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read from env variables or fallback
const config = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '3306', 10),
};

export const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getPrevDateStr = (str) => {
  const [y, m, d] = str.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() - 1);
  return formatDate(date);
};

export async function recalculateHabitStreaks(connection, habitId, todayStr) {
  // Use DATE_FORMAT to bypass any client-side timezone parsing issues
  const [logs] = await connection.query(
    "SELECT DATE_FORMAT(completed_date, '%Y-%m-%d') as completed_date FROM habit_logs WHERE habit_id = ? ORDER BY completed_date ASC",
    [habitId]
  );

  if (logs.length === 0) {
    await connection.query(
      'UPDATE habits SET current_streak = 0, record_streak = 0 WHERE id = ?',
      [habitId]
    );
    return { currentStreak: 0, recordStreak: 0 };
  }

  const completedDates = logs.map(row => row.completed_date);
  const dateSet = new Set(completedDates);

  let currentStreak = 0;
  const yesterdayStr = getPrevDateStr(todayStr);

  let checkStr = null;
  if (dateSet.has(todayStr)) {
    checkStr = todayStr;
  } else if (dateSet.has(yesterdayStr)) {
    checkStr = yesterdayStr;
  }

  if (checkStr) {
    currentStreak = 1;
    let curr = checkStr;
    while (true) {
      const prev = getPrevDateStr(curr);
      if (dateSet.has(prev)) {
        currentStreak++;
        curr = prev;
      } else {
        break;
      }
    }
  }

  // Calculate max consecutive run
  let recordStreak = 0;
  let currentRun = 0;
  let lastDateStr = null;

  for (const dateStr of completedDates) {
    if (lastDateStr === null) {
      currentRun = 1;
    } else {
      const expectedPrev = getPrevDateStr(dateStr);
      if (expectedPrev === lastDateStr) {
        currentRun++;
      } else if (dateStr !== lastDateStr) {
        recordStreak = Math.max(recordStreak, currentRun);
        currentRun = 1;
      }
    }
    lastDateStr = dateStr;
  }
  recordStreak = Math.max(recordStreak, currentRun);

  await connection.query(
    'UPDATE habits SET current_streak = ?, record_streak = ? WHERE id = ?',
    [currentStreak, recordStreak, habitId]
  );

  return { currentStreak, recordStreak };
}

let pool;

export async function initDatabase() {
  try {
    // 1. Connect without database to create it if not exists
    const tempConnection = await mysql.createConnection(config);
    await tempConnection.query('CREATE DATABASE IF NOT EXISTS streakup CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;');
    await tempConnection.end();

    // 2. Setup connection pool with database selected
    pool = mysql.createPool({
      ...config,
      database: 'streakup',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log('Database pool created successfully.');

    // 3. Initialize tables (database.sql is located at backend/database.sql)
    const sqlPath = path.join(__dirname, '..', '..', 'database.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');
    
    // Split SQL content by semicolon (simple execution for table setup)
    const statements = sqlContent
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const connection = await pool.getConnection();
    try {
      for (const statement of statements) {
        await connection.query(statement);
      }
      console.log('Tables checked/created successfully.');

      // 4. Seed initial mock data if empty
      await seedMockData(connection);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}

async function seedMockData(connection) {
  // Check if we need to seed
  const [users] = await connection.query('SELECT COUNT(*) as count FROM users');
  if (users[0].count === 0) {
    console.log('Seeding default user...');
    await connection.query(`
      INSERT INTO users (id, name, avatar_url, level, xp)
      VALUES (1, 'Nguyễn Tài', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM0jQPgy_YnFtNzG3MdOUMNKUQiQ7SCg7CBpXI1PgxThkf6QTCaSv0Ks2MLrWaWBOJa4bOMHGqeDbVBUk3x4M2Ha40QnfCOI9hR9dRDK-g-TeaWdDU96vCZ_UGYjhMftZuxtztKkXVlmGzmQvVj0RcPgHyq4SYt5N68KqfSnYvR5YB-_J1zoDpeMR2_Fl1Q9RCDgzv1-6iku4E042N8J3RLQZtEjmVk_OH9q9EA7yBNwPQEhCIGLo', 12, 1150)
    `);
  }

  const [habits] = await connection.query('SELECT COUNT(*) as count FROM habits');
  if (habits[0].count === 0) {
    console.log('Seeding default habits and generating 60 days of historical logs...');
    const defaultHabits = [
      { id: 1, name: 'Chạy bộ', goal: 'Mục tiêu: 5km mỗi sáng', emoji: '🏃', prob: 0.75 },
      { id: 2, name: 'Học Java', goal: 'Học Java', emoji: '📚', prob: 0.65 },
      { id: 3, name: 'Uống nước', goal: '2 lít mỗi ngày', emoji: '💧', prob: 0.85 },
      { id: 4, name: 'Ngủ trước 11 PM', goal: 'Nghỉ ngơi đầy đủ', emoji: '🛏', prob: 0.55 }
    ];

    const todayStr = formatDate(new Date());

    for (const h of defaultHabits) {
      await connection.query(
        'INSERT INTO habits (id, user_id, name, goal, emoji) VALUES (?, 1, ?, ?, ?)',
        [h.id, h.name, h.goal, h.emoji]
      );

      // Generate history logs for the last 60 days
      const today = new Date();
      const logs = [];
      
      for (let i = 59; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const logDateStr = formatDate(d);

        let completed = Math.random() < h.prob;
        
        // Specific mock setups to match index.html features:
        // - Học Java (id 2) is completed today (i = 0)
        // - Chạy bộ (id 1), Uống nước (id 3), Ngủ (id 4) are NOT completed today (so complete button shows up)
        if (i === 0) {
          completed = h.id === 2;
        }

        if (completed) {
          logs.push(logDateStr);
        }
      }

      for (const logDate of logs) {
        await connection.query(
          'INSERT IGNORE INTO habit_logs (habit_id, completed_date) VALUES (?, ?)',
          [h.id, logDate]
        );
      }

      // Recalculate streak values based on generated logs
      await recalculateHabitStreaks(connection, h.id, todayStr);
    }
    console.log('Seeding completed successfully!');
  }
}

export function getPool() {
  if (!pool) {
    throw new Error('Database pool not initialized. Call initDatabase() first.');
  }
  return pool;
}
