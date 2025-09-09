import { Router } from 'express';
import fs from 'fs-extra';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../database/init';

const router = Router();
const db = getDatabase();

// Create backup
router.post('/create', async (req, res) => {
  try {
    const { name, sourcePath, description } = req.body;
    
    if (!name || !sourcePath) {
      return res.status(400).json({ error: 'Name and source path are required' });
    }

    const backupId = uuidv4();
    const backupPath = path.join('./backups', backupId);
    
    // Create backup directory
    await fs.ensureDir(backupPath);
    
    // Copy files
    await fs.copy(sourcePath, backupPath);
    
    // Get backup info
    const stats = await fs.stat(backupPath);
    const files = await fs.readdir(backupPath, { recursive: true });
    
    // Save to database
    db.run(
      `INSERT INTO backup_info 
       (id, name, source_path, backup_path, created_at, size, files_count, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [backupId, name, sourcePath, backupPath, new Date().toISOString(), stats.size, files.length, description || ''],
      function(err: any) {
        if (err) {
          console.error('Database error:', err);
          res.status(500).json({ error: 'Failed to save backup info' });
        } else {
          res.json({ 
            backupId, 
            message: 'Backup created successfully',
            backupPath,
            size: stats.size,
            filesCount: files.length
          });
        }
      }
    );
  } catch (error) {
    console.error('Backup creation error:', error);
    res.status(500).json({ error: 'Failed to create backup' });
  }
});

// Get all backups
router.get('/list', (req, res) => {
  db.all(
    'SELECT * FROM backup_info ORDER BY created_at DESC',
    [],
    (err: any, rows: any[]) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to get backups' });
      } else {
        res.json(rows.map(row => ({
          ...row,
          createdAt: new Date(row.created_at)
        })));
      }
    }
  );
});

// Restore from backup
router.post('/restore/:backupId', async (req, res) => {
  try {
    const { backupId } = req.params;
    const { targetPath } = req.body;
    
    if (!targetPath) {
      return res.status(400).json({ error: 'Target path is required' });
    }

    // Get backup info
    db.get(
      'SELECT * FROM backup_info WHERE id = ?',
      [backupId],
      async (err: any, row: any) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ error: 'Failed to get backup info' });
        }

        if (!row) {
          return res.status(404).json({ error: 'Backup not found' });
        }

        try {
          // Restore files
          await fs.copy(row.backup_path, targetPath);
          res.json({ message: 'Backup restored successfully' });
        } catch (error) {
          console.error('Restore error:', error);
          res.status(500).json({ error: 'Failed to restore backup' });
        }
      }
    );
  } catch (error) {
    console.error('Restore error:', error);
    res.status(500).json({ error: 'Failed to restore backup' });
  }
});

// Delete backup
router.delete('/:backupId', async (req, res) => {
  try {
    const { backupId } = req.params;
    
    // Get backup info
    db.get(
      'SELECT * FROM backup_info WHERE id = ?',
      [backupId],
      async (err: any, row: any) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ error: 'Failed to get backup info' });
        }

        if (!row) {
          return res.status(404).json({ error: 'Backup not found' });
        }

        try {
          // Delete backup files
          await fs.remove(row.backup_path);
          
          // Delete from database
          db.run(
            'DELETE FROM backup_info WHERE id = ?',
            [backupId],
            function(err: any) {
              if (err) {
                console.error('Database error:', err);
                res.status(500).json({ error: 'Failed to delete backup from database' });
              } else {
                res.json({ message: 'Backup deleted successfully' });
              }
            }
          );
        } catch (error) {
          console.error('Delete error:', error);
          res.status(500).json({ error: 'Failed to delete backup files' });
        }
      }
    );
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete backup' });
  }
});

export { router as backupRoutes };
