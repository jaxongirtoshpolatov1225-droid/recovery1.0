import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, RotateCcw, AlertCircle } from 'lucide-react';
import { settingsApi } from '../services/api';
import { Settings as SettingsType } from '../types';

const Settings = () => {
  const [settings, setSettings] = useState<SettingsType>({
    scan_depth: 5,
    auto_backup: false,
    backup_location: './backups',
    exclude_extensions: ['tmp', 'log', 'cache']
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await settingsApi.getSettings();
      setSettings(data);
    } catch (err) {
      setError('Failed to load settings');
      console.error('Fetch settings error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      // Save each setting individually
      await Promise.all([
        settingsApi.updateSetting('scan_depth', settings.scan_depth, 'number'),
        settingsApi.updateSetting('auto_backup', settings.auto_backup, 'boolean'),
        settingsApi.updateSetting('backup_location', settings.backup_location, 'string'),
        settingsApi.updateSetting('exclude_extensions', settings.exclude_extensions, 'json')
      ]);
      
      setSuccess('Settings saved successfully!');
    } catch (err) {
      setError('Failed to save settings');
      console.error('Save settings error:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('Are you sure you want to reset all settings to default values?')) return;

    try {
      await settingsApi.resetSettings();
      await fetchSettings();
      setSuccess('Settings reset to default values!');
    } catch (err) {
      setError('Failed to reset settings');
      console.error('Reset settings error:', err);
    }
  };

  const handleExcludeExtensionsChange = (value: string) => {
    try {
      const extensions = value.split(',').map(ext => ext.trim()).filter(ext => ext);
      setSettings(prev => ({ ...prev, exclude_extensions: extensions }));
    } catch (err) {
      setError('Invalid extensions format. Use comma-separated values.');
    }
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-2 text-gray-600">
          Configure Recovery 1.0 application settings
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800">{success}</p>
        </div>
      )}

      {/* Settings Form */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">General Settings</h2>
        
        <div className="space-y-6">
          {/* Scan Depth */}
          <div>
            <label className="label">Scan Depth</label>
            <select
              value={settings.scan_depth}
              onChange={(e) => setSettings(prev => ({ ...prev, scan_depth: Number(e.target.value) }))}
              className="input"
            >
              <option value={1}>1 level deep</option>
              <option value={3}>3 levels deep</option>
              <option value={5}>5 levels deep</option>
              <option value={10}>10 levels deep</option>
              <option value={20}>20 levels deep</option>
            </select>
            <p className="text-sm text-gray-500 mt-1">
              How deep to scan directories for deleted files
            </p>
          </div>

          {/* Auto Backup */}
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.auto_backup}
                onChange={(e) => setSettings(prev => ({ ...prev, auto_backup: e.target.checked }))}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Enable Auto Backup</span>
            </label>
            <p className="text-sm text-gray-500 mt-1">
              Automatically create backups when files are recovered
            </p>
          </div>

          {/* Backup Location */}
          <div>
            <label className="label">Backup Location</label>
            <input
              type="text"
              value={settings.backup_location}
              onChange={(e) => setSettings(prev => ({ ...prev, backup_location: e.target.value }))}
              placeholder="Enter backup directory path"
              className="input"
            />
            <p className="text-sm text-gray-500 mt-1">
              Directory where backups will be stored
            </p>
          </div>

          {/* Exclude Extensions */}
          <div>
            <label className="label">Exclude File Extensions</label>
            <input
              type="text"
              value={settings.exclude_extensions.join(', ')}
              onChange={(e) => handleExcludeExtensionsChange(e.target.value)}
              placeholder="tmp, log, cache"
              className="input"
            />
            <p className="text-sm text-gray-500 mt-1">
              File extensions to exclude from scanning (comma-separated)
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn btn-primary flex items-center"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </>
            )}
          </button>
          
          <button
            onClick={handleReset}
            className="btn btn-warning flex items-center"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Default
          </button>
        </div>
      </div>

      {/* About Section */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">About Recovery 1.0</h2>
        <div className="space-y-3 text-sm text-gray-600">
          <p>
            <strong>Version:</strong> 1.0.0
          </p>
          <p>
            <strong>Description:</strong> File Recovery and Backup Management SPA
          </p>
          <p>
            <strong>Technology Stack:</strong> React, Node.js, Express, SQLite
          </p>
          <p>
            <strong>Features:</strong> File recovery, backup management, real-time monitoring, operation history
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
