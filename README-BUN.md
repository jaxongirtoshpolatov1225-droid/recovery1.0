# Recovery 1.0 - Bun.js Version

Modern web-based file recovery and backup management application built with React and Node.js, optimized for Bun.js runtime.

## 🚀 Quick Start with Bun.js

### Prerequisites
1. Install Bun.js: https://bun.sh/docs/installation
2. Or use the installer:
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```

### Installation & Running

1. **Install dependencies:**
   ```bash
   bun install
   cd server && bun install
   cd ../client && bun install
   cd ..
   ```

2. **Start development servers:**
   ```bash
   bun run dev
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 Bun.js Commands

- `bun run dev` - Start both frontend and backend in development mode
- `bun run server` - Start only the backend server with Bun.js
- `bun run client` - Start only the frontend development server
- `bun run build` - Build the frontend for production
- `bun run start` - Start the production server with Bun.js

## ⚡ Bun.js Advantages

- **Faster startup** - Bun.js starts much faster than Node.js
- **Built-in TypeScript** - No need for tsx or tsc
- **Faster package installation** - Bun installs packages faster than npm
- **Better performance** - Optimized JavaScript runtime

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls

### Backend
- Bun.js runtime (instead of Node.js)
- Express framework
- TypeScript for type safety
- SQLite database
- Multer for file handling
- CORS enabled

## 📁 Project Structure

```
recovery-1.0/
├── client/          # React frontend
├── server/          # Bun.js backend
├── package.json     # Node.js package.json
├── bun-package.json # Bun.js package.json
└── README-BUN.md    # This file
```

## 🎯 Features

- **File Recovery** - Recover deleted files from your system
- **Backup Management** - Create and manage file backups
- **Real-time Monitoring** - Monitor file system changes
- **Recovery History** - Track all recovery operations
- **Modern UI** - Beautiful and responsive interface
- **Cross-platform** - Works on Windows, Mac, and Linux

## 📝 Notes

- This version is optimized for Bun.js runtime
- Use `bun-package.json` for Bun.js specific commands
- Bun.js provides better performance and faster startup times
- All TypeScript files run directly without compilation in development
