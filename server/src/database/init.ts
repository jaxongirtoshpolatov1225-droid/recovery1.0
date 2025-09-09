import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs-extra';

const DB_PATH = path.join(__dirname, '../../data/recovery.db');

export async function initDatabase(): Promise<void> {
  // Ensure data directory exists
  await fs.ensureDir(path.dirname(DB_PATH));
  
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        reject(err);
        return;
      }
      
      console.log('📁 Connected to SQLite database');
      
      // Create tables
      db.serialize(() => {
        // Recovery operations table
        db.run(`
          CREATE TABLE IF NOT EXISTS recovery_operations (
            id TEXT PRIMARY KEY,
            type TEXT NOT NULL,
            status TEXT NOT NULL,
            source_path TEXT NOT NULL,
            target_path TEXT,
            files_count INTEGER DEFAULT 0,
            files_processed INTEGER DEFAULT 0,
            start_time DATETIME NOT NULL,
            end_time DATETIME,
            error TEXT
          )
        `);
        
        // File info table
        db.run(`
          CREATE TABLE IF NOT EXISTS file_info (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            path TEXT NOT NULL,
            size INTEGER NOT NULL,
            type TEXT NOT NULL,
            last_modified DATETIME NOT NULL,
            is_deleted BOOLEAN DEFAULT FALSE,
            original_path TEXT,
            operation_id TEXT,
            FOREIGN KEY (operation_id) REFERENCES recovery_operations (id)
          )
        `);
        
        // Backup info table
        db.run(`
          CREATE TABLE IF NOT EXISTS backup_info (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            source_path TEXT NOT NULL,
            backup_path TEXT NOT NULL,
            created_at DATETIME NOT NULL,
            size INTEGER DEFAULT 0,
            files_count INTEGER DEFAULT 0,
            description TEXT
          )
        `);
        
        // Settings table
        db.run(`
          CREATE TABLE IF NOT EXISTS settings (
            id TEXT PRIMARY KEY,
            key TEXT UNIQUE NOT NULL,
            value TEXT NOT NULL,
            type TEXT NOT NULL,
            updated_at DATETIME NOT NULL
          )
        `);
        
        // Insert default settings
        db.run(`
          INSERT OR IGNORE INTO settings (id, key, value, type, updated_at) VALUES
          ('1', 'scan_depth', '5', 'number', datetime('now')),
          ('2', 'auto_backup', 'false', 'boolean', datetime('now')),
          ('3', 'backup_location', './backups', 'string', datetime('now')),
          ('4', 'exclude_extensions', '["tmp", "log", "cache"]', 'json', datetime('now'))
        `);
        
        console.log('✅ Database tables created successfully');
        resolve();
      });
    });
  });
}

export function getDatabase(): sqlite3.Database {
  return new sqlite3.Database(DB_PATH);
}
