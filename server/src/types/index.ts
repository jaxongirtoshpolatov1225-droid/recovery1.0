export interface FileInfo {
  id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  lastModified: Date;
  isDeleted: boolean;
  originalPath?: string;
}

export interface RecoveryOperation {
  id: string;
  type: 'recovery' | 'backup' | 'restore';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  sourcePath: string;
  targetPath?: string;
  filesCount: number;
  filesProcessed: number;
  startTime: Date;
  endTime?: Date;
  error?: string;
}

export interface BackupInfo {
  id: string;
  name: string;
  sourcePath: string;
  backupPath: string;
  createdAt: Date;
  size: number;
  filesCount: number;
  description?: string;
}

export interface Settings {
  id: string;
  key: string;
  value: string;
  type: 'string' | 'number' | 'boolean' | 'json';
  updatedAt: Date;
}

export interface ScanResult {
  deletedFiles: FileInfo[];
  totalFiles: number;
  scanTime: number;
  directory: string;
}

export interface RecoveryProgress {
  operationId: string;
  status: string;
  progress: number;
  currentFile?: string;
  filesProcessed: number;
  totalFiles: number;
}
