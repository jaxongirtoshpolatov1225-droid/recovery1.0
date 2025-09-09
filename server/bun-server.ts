import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileRecoveryRoutes } from './src/routes/fileRecovery';
import { backupRoutes } from './src/routes/backup';
import { historyRoutes } from './src/routes/history';
import { settingsRoutes } from './src/routes/settings';
import { initDatabase } from './src/database/init';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../client/dist')));

// API Routes
app.use('/api/recovery', fileRecoveryRoutes);
app.use('/api/backup', backupRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/settings', settingsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Recovery 1.0 Server is running with Bun.js',
    timestamp: new Date().toISOString(),
    runtime: 'Bun.js'
  });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Initialize database and start server
async function startServer() {
  try {
    await initDatabase();
    console.log('✅ Database initialized successfully');
    
    app.listen(PORT, () => {
      console.log(`🚀 Recovery 1.0 Server running on port ${PORT} with Bun.js`);
      console.log(`📱 Frontend: http://localhost:${PORT}`);
      console.log(`🔧 API: http://localhost:${PORT}/api`);
      console.log(`⚡ Runtime: Bun.js`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
