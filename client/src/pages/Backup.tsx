import { useState, useEffect } from 'react';
import { Plus, Download, Trash2, Archive, Clock, HardDrive } from 'lucide-react';
import { backupApi } from '../services/api';
import { BackupInfo } from '../types';

const Backup = () => {
  const [backups, setBackups] = useState<BackupInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Set<string>>(new Set());

  // Create backup form state
  const [backupName, setBackupName] = useState('');
  const [sourcePath, setSourcePath] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchBackups();
  }, []);

  const fetchBackups = async () => {
    try {
      const data = await backupApi.getBackups();
      setBackups(data);
    } catch (err) {
      setError('Failed to fetch backups');
      console.error('Fetch backups error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!backupName.trim() || !sourcePath.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setCreating(true);
    setError(null);

    try {
      await backupApi.createBackup(backupName, sourcePath, description);
      setBackupName('');
      setSourcePath('');
      setDescription('');
      setShowCreateForm(false);
      await fetchBackups();
    } catch (err) {
      setError('Failed to create backup');
      console.error('Create backup error:', err);
    } finally {
      setCreating(false);
    }
  };

  const handleRestoreBackup = async (backupId: string) => {
    const targetPath = prompt('Enter target path for restoration:');
    if (!targetPath) return;

    try {
      await backupApi.restoreBackup(backupId, targetPath);
      alert('Backup restored successfully!');
    } catch (err) {
      setError('Failed to restore backup');
      console.error('Restore backup error:', err);
    }
  };

  const handleDeleteBackup = async (backupId: string) => {
    if (!confirm('Are you sure you want to delete this backup?')) return;

    setDeleting(prev => new Set(prev).add(backupId));
    setError(null);

    try {
      await backupApi.deleteBackup(backupId);
      await fetchBackups();
    } catch (err) {
      setError('Failed to delete backup');
      console.error('Delete backup error:', err);
    } finally {
      setDeleting(prev => {
        const newSet = new Set(prev);
        newSet.delete(backupId);
        return newSet;
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Backup Management</h1>
          <p className="mt-2 text-gray-600">
            Create and manage file backups
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Backup
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Create Backup Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Backup</h2>
          <form onSubmit={handleCreateBackup} className="space-y-4">
            <div>
              <label className="label">Backup Name *</label>
              <input
                type="text"
                value={backupName}
                onChange={(e) => setBackupName(e.target.value)}
                placeholder="Enter backup name"
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="label">Source Path *</label>
              <input
                type="text"
                value={sourcePath}
                onChange={(e) => setSourcePath(e.target.value)}
                placeholder="Enter source directory path"
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="label">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter backup description (optional)"
                className="input"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-4">
              <button
                type="submit"
                disabled={creating}
                className="btn btn-primary flex items-center"
              >
                {creating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Archive className="h-4 w-4 mr-2" />
                    Create Backup
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Backups List */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Backups</h2>
        {backups.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Archive className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p>No backups found</p>
            <p className="text-sm">Create your first backup to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {backups.map((backup) => (
              <div key={backup.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <Archive className="h-8 w-8 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{backup.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Source: {backup.sourcePath}
                      </p>
                      {backup.description && (
                        <p className="text-sm text-gray-600 mt-1">{backup.description}</p>
                      )}
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center">
                          <HardDrive className="h-3 w-3 mr-1" />
                          {formatFileSize(backup.size)}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatDate(backup.createdAt)}
                        </span>
                        <span>{backup.filesCount} files</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleRestoreBackup(backup.id)}
                      className="btn btn-success text-sm flex items-center"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Restore
                    </button>
                    <button
                      onClick={() => handleDeleteBackup(backup.id)}
                      disabled={deleting.has(backup.id)}
                      className="btn btn-danger text-sm flex items-center"
                    >
                      {deleting.has(backup.id) ? (
                        <>
                          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Backup;
