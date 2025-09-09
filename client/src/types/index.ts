export interface FileInfo {
  id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  lastModified: string;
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
  startTime: string;
  endTime?: string;
  error?: string;
}

export interface BackupInfo {
  id: string;
  name: string;
  sourcePath: string;
  backupPath: string;
  createdAt: string;
  size: number;
  filesCount: number;
  description?: string;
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

export interface Settings {
  scan_depth: number;
  auto_backup: boolean;
  backup_location: string;
  exclude_extensions: string[];
}
