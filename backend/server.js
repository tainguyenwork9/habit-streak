import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { initDatabase } from './src/config/db.js';
import userRoutes from './src/routes/userRoutes.js';
import habitRoutes from './src/routes/habitRoutes.js';
import statsRoutes from './src/routes/statsRoutes.js';
import achievementRoutes from './src/routes/achievementRoutes.js';
import systemRoutes from './src/routes/systemRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes configuration
app.use('/api/user', userRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api', systemRoutes);

// Initialize database then start server
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Server failed to start due to database error:', err);
});
