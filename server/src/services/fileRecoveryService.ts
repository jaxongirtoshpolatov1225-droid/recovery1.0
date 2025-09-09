import fs from 'fs-extra';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { FileInfo, ScanResult, RecoveryOperation } from '../types';
import { getDatabase } from '../database/init';

export class FileRecoveryService {
  private db: any;

  constructor() {
    this.db = getDatabase();
  }

  async scanForDeletedFiles(directory: string, depth: number = 5): Promise<ScanResult> {
    const startTime = Date.now();
    const deletedFiles: FileInfo[] = [];
    let totalFiles = 0;

    try {
      await this.scanDirectory(directory, depth, deletedFiles, totalFiles);
      
      const scanTime = Date.now() - startTime;
      
      return {
        deletedFiles,
        totalFiles,
        scanTime,
        directory
      };
    } catch (error) {
      throw new Error(`Scan failed: ${error}`);
    }
  }

  private async scanDirectory(
    dir: string, 
    depth: number, 
    deletedFiles: FileInfo[], 
    totalFiles: number
  ): Promise<void> {
    if (depth <= 0) return;

    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        totalFiles++;

        if (entry.isDirectory()) {
          await this.scanDirectory(fullPath, depth - 1, deletedFiles, totalFiles);
        } else if (entry.isFile()) {
          // Check if file is accessible (not deleted)
          try {
            const stats = await fs.stat(fullPath);
            // File exists and is accessible
          } catch (error) {
            // File might be deleted or inaccessible
            const fileInfo: FileInfo = {
              id: uuidv4(),
              name: entry.name,
              path: fullPath,
              size: 0, // Unknown size for deleted files
              type: path.extname(entry.name),
              lastModified: new Date(),
              isDeleted: true,
              originalPath: fullPath
            };
            deletedFiles.push(fileInfo);
          }
        }
      }
    } catch (error) {
      // Directory might be inaccessible
      console.warn(`Cannot access directory: ${dir}`);
    }
  }

  async recoverFile(fileId: string, targetPath: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM file_info WHERE id = ?',
        [fileId],
        (err: any, row: any) => {
          if (err) {
            reject(err);
            return;
          }

          if (!row) {
            reject(new Error('File not found'));
            return;
          }

          // In a real implementation, you would use file recovery techniques
          // For now, we'll simulate recovery by creating a placeholder file
          this.simulateFileRecovery(row, targetPath)
            .then(() => resolve(true))
            .catch(reject);
        }
      );
    });
  }

  private async simulateFileRecovery(fileInfo: any, targetPath: string): Promise<void> {
    const recoveredPath = path.join(targetPath, fileInfo.name);
    
    // Create a placeholder file (in real implementation, use actual recovery)
    await fs.ensureDir(path.dirname(recoveredPath));
    await fs.writeFile(recoveredPath, `Recovered file: ${fileInfo.name}\nOriginal path: ${fileInfo.path}\nRecovered at: ${new Date().toISOString()}`);
    
    // Update database
    this.db.run(
      'UPDATE file_info SET is_deleted = FALSE, path = ? WHERE id = ?',
      [recoveredPath, fileInfo.id]
    );
  }

  async createRecoveryOperation(
    type: 'recovery' | 'backup' | 'restore',
    sourcePath: string,
    targetPath?: string
  ): Promise<string> {
    const operationId = uuidv4();
    
    return new Promise((resolve, reject) => {
      this.db.run(
        `INSERT INTO recovery_operations 
         (id, type, status, source_path, target_path, start_time) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [operationId, type, 'pending', sourcePath, targetPath || '', new Date().toISOString()],
        function(err: any) {
          if (err) {
            reject(err);
          } else {
            resolve(operationId);
          }
        }
      );
    });
  }

  async updateOperationStatus(
    operationId: string, 
    status: string, 
    filesProcessed: number = 0,
    error?: string
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const endTime = status === 'completed' || status === 'failed' ? new Date().toISOString() : null;
      
      this.db.run(
        `UPDATE recovery_operations 
         SET status = ?, files_processed = ?, end_time = ?, error = ?
         WHERE id = ?`,
        [status, filesProcessed, endTime, error || null, operationId],
        function(err: any) {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        }
      );
    });
  }

  async getRecoveryHistory(): Promise<RecoveryOperation[]> {
    return new Promise((resolve, reject) => {
      this.db.all(
        'SELECT * FROM recovery_operations ORDER BY start_time DESC',
        [],
        (err: any, rows: any[]) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows.map(row => ({
              ...row,
              startTime: new Date(row.start_time),
              endTime: row.end_time ? new Date(row.end_time) : undefined
            })));
          }
        }
      );
    });
  }
}
