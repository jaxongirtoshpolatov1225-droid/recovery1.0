import axios from 'axios';
import { FileInfo, RecoveryOperation, BackupInfo, ScanResult, Settings } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// File Recovery API
export const fileRecoveryApi = {
  scanForDeletedFiles: async (directory: string, depth: number = 5): Promise<ScanResult> => {
    const response = await api.post('/recovery/scan', { directory, depth });
    return response.data;
  },

  recoverFile: async (fileId: string, targetPath: string): Promise<void> => {
    await api.post(`/recovery/recover/${fileId}`, { targetPath });
  },

  getRecoveryHistory: async (): Promise<RecoveryOperation[]> => {
    const response = await api.get('/recovery/history');
    return response.data;
  },

  createRecoveryOperation: async (type: string, sourcePath: string, targetPath?: string): Promise<{ operationId: string }> => {
    const response = await api.post('/recovery/operation', { type, sourcePath, targetPath });
    return response.data;
  },

  updateOperationStatus: async (operationId: string, status: string, filesProcessed?: number, error?: string): Promise<void> => {
    await api.put(`/recovery/operation/${operationId}`, { status, filesProcessed, error });
  },
};

// Backup API
export const backupApi = {
  createBackup: async (name: string, sourcePath: string, description?: string): Promise<{ backupId: string; message: string; backupPath: string; size: number; filesCount: number }> => {
    const response = await api.post('/backup/create', { name, sourcePath, description });
    return response.data;
  },

  getBackups: async (): Promise<BackupInfo[]> => {
    const response = await api.get('/backup/list');
    return response.data;
  },

  restoreBackup: async (backupId: string, targetPath: string): Promise<void> => {
    await api.post(`/backup/restore/${backupId}`, { targetPath });
  },

  deleteBackup: async (backupId: string): Promise<void> => {
    await api.delete(`/backup/${backupId}`);
  },
};

// History API
export const historyApi = {
  getOperations: async (): Promise<RecoveryOperation[]> => {
    const response = await api.get('/history/operations');
    return response.data;
  },

  getOperation: async (operationId: string): Promise<RecoveryOperation> => {
    const response = await api.get(`/history/operations/${operationId}`);
    return response.data;
  },

  getOperationFiles: async (operationId: string): Promise<FileInfo[]> => {
    const response = await api.get(`/history/operations/${operationId}/files`);
    return response.data;
  },

  getStats: async (): Promise<Record<string, number>> => {
    const response = await api.get('/history/stats');
    return response.data;
  },

  clearOldHistory: async (): Promise<{ message: string; deletedCount: number }> => {
    const response = await api.delete('/history/clear-old');
    return response.data;
  },
};

// Settings API
export const settingsApi = {
  getSettings: async (): Promise<Settings> => {
    const response = await api.get('/settings');
    return response.data;
  },

  getSetting: async (key: string): Promise<{ key: string; value: any; type: string }> => {
    const response = await api.get(`/settings/${key}`);
    return response.data;
  },

  updateSetting: async (key: string, value: any, type: string = 'string'): Promise<void> => {
    await api.put(`/settings/${key}`, { value, type });
  },

  resetSettings: async (): Promise<void> => {
    await api.post('/settings/reset');
  },
};

// Health check
export const healthCheck = async (): Promise<{ status: string; message: string; timestamp: string }> => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
