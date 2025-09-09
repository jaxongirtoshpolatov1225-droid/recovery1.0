const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock users database
let users = [
  {
    id: 1,
    name: 'Demo User',
    email: 'demo@recovery1.com',
    password: 'demo123',
    bio: 'Demo user for testing',
    createdAt: new Date().toISOString()
  }
];

// Mock authentication
const generateToken = (user) => {
  return `mock_token_${user.id}_${Date.now()}`;
};

// Auth routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password, // In real app, hash this
    bio: '',
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  
  const token = generateToken(newUser);
  
  res.json({
    message: 'User registered successfully',
    token,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      bio: newUser.bio
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  const token = generateToken(user);
  
  res.json({
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio
    }
  });
});

app.get('/api/auth/profile', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  // Mock token validation
  const userId = parseInt(token.split('_')[2]);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  
  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio
    }
  });
});

app.put('/api/auth/profile', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  const userId = parseInt(token.split('_')[2]);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  
  // Update user
  Object.assign(user, req.body);
  
  res.json({
    message: 'Profile updated successfully',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio
    }
  });
});

// Mock data routes
app.get('/api/tasks', (req, res) => {
  res.json({
    body: [
      { id: 1, name: '30 minutes of exercise', completed: true, streak: 5 },
      { id: 2, name: 'Drink 8 glasses of water', completed: false, streak: 0 },
      { id: 3, name: 'Get 8 hours of sleep', completed: true, streak: 3 },
      { id: 4, name: 'Take vitamins', completed: false, streak: 0 }
    ],
    soul: [
      { id: 1, name: 'Morning prayer/meditation', completed: true, streak: 7 },
      { id: 2, name: 'Gratitude journaling', completed: true, streak: 4 },
      { id: 3, name: 'Read spiritual text', completed: false, streak: 0 },
      { id: 4, name: 'Acts of kindness', completed: true, streak: 2 }
    ],
    mind: [
      { id: 1, name: 'Read for 30 minutes', completed: true, streak: 6 },
      { id: 2, name: 'Learn something new', completed: false, streak: 0 },
      { id: 3, name: 'Practice a skill', completed: true, streak: 3 },
      { id: 4, name: 'Write in journal', completed: true, streak: 8 }
    ]
  });
});

app.get('/api/goals', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'Exercise Daily',
      category: 'body',
      description: 'Complete 30 minutes of physical activity every day',
      status: 'active',
      progress: 75,
      dueDate: '2024-02-01',
      completedTasks: 15,
      totalTasks: 20
    },
    {
      id: 2,
      title: 'Meditation Practice',
      category: 'soul',
      description: 'Practice mindfulness meditation for 20 minutes daily',
      status: 'active',
      progress: 60,
      dueDate: '2024-01-15',
      completedTasks: 12,
      totalTasks: 20
    }
  ]);
});

app.get('/api/analytics/stats', (req, res) => {
  res.json({
    bodyCompletion: 85,
    soulCompletion: 72,
    mindCompletion: 91,
    currentStreak: 12,
    totalDays: 45,
    achievements: 8
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Recovery 1.0 Mock Server is running',
    timestamp: new Date().toISOString()
  });
});

// Serve static files
app.use(express.static(path.join(__dirname, '../client/dist')));

// Catch all handler
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Recovery 1.0 Mock Server running on port ${PORT}`);
  console.log(`📱 Frontend: http://localhost:${PORT}`);
  console.log(`🔧 API: http://localhost:${PORT}/api`);
  console.log(`✅ Mock data available for testing`);
});
