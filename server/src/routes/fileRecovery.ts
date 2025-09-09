import { Router } from 'express';
import { FileRecoveryService } from '../services/fileRecoveryService';

const router = Router();
const recoveryService = new FileRecoveryService();

// Scan for deleted files
router.post('/scan', async (req, res) => {
  try {
    const { directory, depth = 5 } = req.body;
    
    if (!directory) {
      return res.status(400).json({ error: 'Directory path is required' });
    }

    const result = await recoveryService.scanForDeletedFiles(directory, depth);
    res.json(result);
  } catch (error) {
    console.error('Scan error:', error);
    res.status(500).json({ error: 'Failed to scan directory' });
  }
});

// Recover a specific file
router.post('/recover/:fileId', async (req, res) => {
  try {
    const { fileId } = req.params;
    const { targetPath } = req.body;
    
    if (!targetPath) {
      return res.status(400).json({ error: 'Target path is required' });
    }

    const success = await recoveryService.recoverFile(fileId, targetPath);
    
    if (success) {
      res.json({ message: 'File recovered successfully' });
    } else {
      res.status(500).json({ error: 'Failed to recover file' });
    }
  } catch (error) {
    console.error('Recovery error:', error);
    res.status(500).json({ error: 'Failed to recover file' });
  }
});

// Get recovery history
router.get('/history', async (req, res) => {
  try {
    const history = await recoveryService.getRecoveryHistory();
    res.json(history);
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to get recovery history' });
  }
});

// Create recovery operation
router.post('/operation', async (req, res) => {
  try {
    const { type, sourcePath, targetPath } = req.body;
    
    if (!type || !sourcePath) {
      return res.status(400).json({ error: 'Type and source path are required' });
    }

    const operationId = await recoveryService.createRecoveryOperation(type, sourcePath, targetPath);
    res.json({ operationId, message: 'Recovery operation created' });
  } catch (error) {
    console.error('Operation creation error:', error);
    res.status(500).json({ error: 'Failed to create recovery operation' });
  }
});

// Update operation status
router.put('/operation/:operationId', async (req, res) => {
  try {
    const { operationId } = req.params;
    const { status, filesProcessed, error } = req.body;
    
    await recoveryService.updateOperationStatus(operationId, status, filesProcessed, error);
    res.json({ message: 'Operation status updated' });
  } catch (error) {
    console.error('Status update error:', error);
    res.status(500).json({ error: 'Failed to update operation status' });
  }
});

export { router as fileRecoveryRoutes };
