import { Router } from 'express';
import { getDatabase } from '../database/init';

const router = Router();
const db = getDatabase();

// Get all settings
router.get('/', (req, res) => {
  db.all(
    'SELECT * FROM settings ORDER BY key',
    [],
    (err: any, rows: any[]) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to get settings' });
      } else {
        const settings: any = {};
        rows.forEach(row => {
          let value: any = row.value;
          
          // Parse value based on type
          switch (row.type) {
            case 'number':
              value = Number(value);
              break;
            case 'boolean':
              value = value === 'true';
              break;
            case 'json':
              try {
                value = JSON.parse(value);
              } catch (e) {
                value = value;
              }
              break;
            default:
              value = value;
          }
          
          settings[row.key] = value;
        });
        
        res.json(settings);
      }
    }
  );
});

// Get specific setting
router.get('/:key', (req, res) => {
  const { key } = req.params;
  
  db.get(
    'SELECT * FROM settings WHERE key = ?',
    [key],
    (err: any, row: any) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to get setting' });
      } else if (!row) {
        res.status(404).json({ error: 'Setting not found' });
      } else {
        let value: any = row.value;
        
        // Parse value based on type
        switch (row.type) {
          case 'number':
            value = Number(value);
            break;
          case 'boolean':
            value = value === 'true';
            break;
          case 'json':
            try {
              value = JSON.parse(value);
            } catch (e) {
              value = value;
            }
            break;
        }
        
        res.json({ key: row.key, value, type: row.type });
      }
    }
  );
});

// Update setting
router.put('/:key', (req, res) => {
  const { key } = req.params;
  const { value, type = 'string' } = req.body;
  
  if (value === undefined) {
    return res.status(400).json({ error: 'Value is required' });
  }

  let stringValue: string;
  
  // Convert value to string based on type
  switch (type) {
    case 'number':
      stringValue = String(Number(value));
      break;
    case 'boolean':
      stringValue = String(Boolean(value));
      break;
    case 'json':
      stringValue = JSON.stringify(value);
      break;
    default:
      stringValue = String(value);
  }

  db.run(
    `INSERT OR REPLACE INTO settings (id, key, value, type, updated_at)
     VALUES ((SELECT id FROM settings WHERE key = ?), ?, ?, ?, ?)`,
    [key, key, stringValue, type, new Date().toISOString()],
    function(err: any) {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to update setting' });
      } else {
        res.json({ message: 'Setting updated successfully' });
      }
    }
  );
});

// Reset settings to default
router.post('/reset', (req, res) => {
  const defaultSettings = [
    ['1', 'scan_depth', '5', 'number'],
    ['2', 'auto_backup', 'false', 'boolean'],
    ['3', 'backup_location', './backups', 'string'],
    ['4', 'exclude_extensions', '["tmp", "log", "cache"]', 'json']
  ];

  // Clear existing settings
  db.run('DELETE FROM settings', [], (err: any) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to reset settings' });
    }

    // Insert default settings
    const stmt = db.prepare(`
      INSERT INTO settings (id, key, value, type, updated_at)
      VALUES (?, ?, ?, ?, ?)
    `);

    defaultSettings.forEach(([id, key, value, type]) => {
      stmt.run([id, key, value, type, new Date().toISOString()]);
    });

    stmt.finalize((err: any) => {
      if (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Failed to insert default settings' });
      } else {
        res.json({ message: 'Settings reset to default successfully' });
      }
    });
  });
});

export { router as settingsRoutes };
