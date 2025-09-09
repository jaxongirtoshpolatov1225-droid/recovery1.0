import { Router } from 'express';
import { getDatabase } from '../database/init';

const router = Router();
const db = getDatabase();

// Get all recovery operations history
router.get('/operations', (req, res) => {
  db.all(
    `SELECT * FROM recovery_operations 
     ORDER BY start_time DESC 
     LIMIT 100`,
    [],
    (err: any, rows: any[]) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to get operations history' });
      } else {
        res.json(rows.map(row => ({
          ...row,
          startTime: new Date(row.start_time),
          endTime: row.end_time ? new Date(row.end_time) : undefined
        })));
      }
    }
  );
});

// Get operation by ID
router.get('/operations/:operationId', (req, res) => {
  const { operationId } = req.params;
  
  db.get(
    'SELECT * FROM recovery_operations WHERE id = ?',
    [operationId],
    (err: any, row: any) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to get operation' });
      } else if (!row) {
        res.status(404).json({ error: 'Operation not found' });
      } else {
        res.json({
          ...row,
          startTime: new Date(row.start_time),
          endTime: row.end_time ? new Date(row.end_time) : undefined
        });
      }
    }
  );
});

// Get files for an operation
router.get('/operations/:operationId/files', (req, res) => {
  const { operationId } = req.params;
  
  db.all(
    'SELECT * FROM file_info WHERE operation_id = ? ORDER BY name',
    [operationId],
    (err: any, rows: any[]) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to get operation files' });
      } else {
        res.json(rows.map(row => ({
          ...row,
          lastModified: new Date(row.last_modified)
        })));
      }
    }
  );
});

// Get statistics
router.get('/stats', (req, res) => {
  const queries = [
    'SELECT COUNT(*) as total_operations FROM recovery_operations',
    'SELECT COUNT(*) as completed_operations FROM recovery_operations WHERE status = "completed"',
    'SELECT COUNT(*) as failed_operations FROM recovery_operations WHERE status = "failed"',
    'SELECT COUNT(*) as total_files FROM file_info',
    'SELECT COUNT(*) as deleted_files FROM file_info WHERE is_deleted = TRUE',
    'SELECT COUNT(*) as total_backups FROM backup_info'
  ];

  const stats: any = {};
  let completedQueries = 0;

  queries.forEach((query, index) => {
    db.get(query, [], (err: any, row: any) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Failed to get statistics' });
      }

      const key = Object.keys(row)[0];
      stats[key] = row[key];
      completedQueries++;

      if (completedQueries === queries.length) {
        res.json(stats);
      }
    });
  });
});

// Clear old history (older than 30 days)
router.delete('/clear-old', (req, res) => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  db.run(
    'DELETE FROM recovery_operations WHERE start_time < ?',
    [thirtyDaysAgo.toISOString()],
    function(err: any) {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to clear old history' });
      } else {
        res.json({ 
          message: 'Old history cleared successfully',
          deletedCount: this.changes
        });
      }
    }
  );
});

export { router as historyRoutes };
