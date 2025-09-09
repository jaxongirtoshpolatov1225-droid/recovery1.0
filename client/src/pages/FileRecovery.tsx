import { useState } from 'react';
import { Search, Download, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { fileRecoveryApi } from '../services/api';
import { ScanResult, FileInfo } from '../types';

const FileRecovery = () => {
  const [directory, setDirectory] = useState('');
  const [depth, setDepth] = useState(5);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recoveringFiles, setRecoveringFiles] = useState<Set<string>>(new Set());

  const handleScan = async () => {
    if (!directory.trim()) {
      setError('Please enter a directory path');
      return;
    }

    setLoading(true);
    setError(null);
    setScanResult(null);

    try {
      const result = await fileRecoveryApi.scanForDeletedFiles(directory, depth);
      setScanResult(result);
    } catch (err) {
      setError('Failed to scan directory. Please check the path and try again.');
      console.error('Scan error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRecoverFile = async (file: FileInfo, targetPath: string) => {
    if (!targetPath.trim()) {
      setError('Please enter a target path for recovery');
      return;
    }

    setRecoveringFiles(prev => new Set(prev).add(file.id));
    setError(null);

    try {
      await fileRecoveryApi.recoverFile(file.id, targetPath);
      // Update the file status in the scan result
      if (scanResult) {
        setScanResult({
          ...scanResult,
          deletedFiles: scanResult.deletedFiles.map(f => 
            f.id === file.id ? { ...f, isDeleted: false } : f
          )
        });
      }
    } catch (err) {
      setError(`Failed to recover file: ${file.name}`);
      console.error('Recovery error:', err);
    } finally {
      setRecoveringFiles(prev => {
        const newSet = new Set(prev);
        newSet.delete(file.id);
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">File Recovery</h1>
        <p className="mt-2 text-gray-600">
          Scan directories for deleted files and recover them
        </p>
      </div>

      {/* Scan Form */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Scan for Deleted Files</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Directory Path</label>
            <input
              type="text"
              value={directory}
              onChange={(e) => setDirectory(e.target.value)}
              placeholder="Enter directory path to scan (e.g., C:\Users\Documents)"
              className="input"
            />
          </div>
          
          <div>
            <label className="label">Scan Depth</label>
            <select
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="input"
            >
              <option value={1}>1 level deep</option>
              <option value={3}>3 levels deep</option>
              <option value={5}>5 levels deep</option>
              <option value={10}>10 levels deep</option>
            </select>
          </div>

          <button
            onClick={handleScan}
            disabled={loading}
            className="btn btn-primary flex items-center"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Scanning...
              </>
            ) : (
              <>
                <Search className="h-4 w-4 mr-2" />
                Start Scan
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Scan Results */}
      {scanResult && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Scan Results</h2>
            <div className="text-sm text-gray-500">
              Found {scanResult.deletedFiles.length} deleted files in {scanResult.scanTime}ms
            </div>
          </div>

          {scanResult.deletedFiles.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <p>No deleted files found in the specified directory</p>
            </div>
          ) : (
            <div className="space-y-3">
              {scanResult.deletedFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      {file.isDeleted ? (
                        <AlertCircle className="h-6 w-6 text-red-500" />
                      ) : (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-500">{file.path}</p>
                      <p className="text-xs text-gray-400">
                        {formatFileSize(file.size)} • {formatDate(file.lastModified)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {file.isDeleted ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Recovery path"
                          className="px-3 py-1 text-sm border border-gray-300 rounded"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const targetPath = (e.target as HTMLInputElement).value;
                              handleRecoverFile(file, targetPath);
                            }
                          }}
                        />
                        <button
                          onClick={() => {
                            const targetPath = prompt('Enter recovery path:');
                            if (targetPath) {
                              handleRecoverFile(file, targetPath);
                            }
                          }}
                          disabled={recoveringFiles.has(file.id)}
                          className="btn btn-success text-sm flex items-center"
                        >
                          {recoveringFiles.has(file.id) ? (
                            <>
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                              Recovering...
                            </>
                          ) : (
                            <>
                              <Download className="h-3 w-3 mr-1" />
                              Recover
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <span className="text-green-600 text-sm font-medium flex items-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Recovered
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FileRecovery;
