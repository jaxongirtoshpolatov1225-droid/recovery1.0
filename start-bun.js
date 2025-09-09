#!/usr/bin/env bun

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Recovery 1.0 with Bun.js...\n');

// Start server
const server = spawn('bun', ['--watch', 'server/bun-server.ts'], {
  stdio: 'inherit',
  shell: true
});

// Start client
const client = spawn('bun', ['run', 'vite'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit',
  shell: true
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  server.kill();
  client.kill();
  process.exit(0);
});

server.on('error', (err) => {
  console.error('❌ Server error:', err);
});

client.on('error', (err) => {
  console.error('❌ Client error:', err);
});

console.log('✅ Both servers started successfully!');
console.log('📱 Frontend: http://localhost:3000');
console.log('🔧 Backend: http://localhost:5000');
console.log('⚡ Runtime: Bun.js');
console.log('\nPress Ctrl+C to stop both servers');
