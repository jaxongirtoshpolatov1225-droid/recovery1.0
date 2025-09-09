import { useState, useEffect } from 'react';
import { History as HistoryIcon, Clock, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { historyApi } from '../services/api';
import { RecoveryOperation } from '../types';

const History = () => {
  const [operations, setOperations] = useState<RecoveryOperation[]>([]);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOperation, setSelectedOperation] = useState<RecoveryOperation | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [operationsData, statsData] = await Promise.all([
        historyApi.getOperations(),
        historyApi.getStats()
      ]);
      setOperations(operationsData);
      setStats(statsData);
    } catch (err) {
      setError('Failed to fetch history data');
      console.error('Fetch history error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearOldHistory = async () => {
    if (!confirm('Are you sure you want to clear old history (older than 30 days)?')) return;

    try {
      await historyApi.clearOldHistory();
      await fetchData();
    } catch (err) {
      setError('Failed to clear old history');
      console.error('Clear history error:', err);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-success-600" />;
      case 'failed':
        return <AlertTriangle className="h-5 w-5 text-danger-600" />;
      case 'in_progress':
        return <Clock className="h-5 w-5 text-warning-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-success-600 bg-success-100';
      case 'failed':
        return 'text-danger-600 bg-danger-100';
      case 'in_progress':
        return 'text-warning-600 bg-warning-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getDuration = (startTime: string, endTime?: string) => {
    const start = new Date(startTime);
    const end = endTime ? new Date(endTime) : new Date();
    const diff = end.getTime() - start.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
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
          <h1 className="text-3xl font-bold text-gray-900">Operation History</h1>
          <p className="mt-2 text-gray-600">
            View and manage all recovery and backup operations
          </p>
        </div>
        <button
          onClick={handleClearOldHistory}
          className="btn btn-warning flex items-center"
        >
          <X className="h-4 w-4 mr-2" />
          Clear Old History
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <HistoryIcon className="h-8 w-8 text-primary-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Operations</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_operations || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-success-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completed</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.completed_operations || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <AlertTriangle className="h-8 w-8 text-danger-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Failed</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.failed_operations || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-warning-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Files Processed</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_files || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Operations List */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">All Operations</h2>
        {operations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <HistoryIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p>No operations found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {operations.map((operation) => (
              <div 
                key={operation.id} 
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedOperation(operation)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getStatusIcon(operation.status)}
                    <div>
                      <p className="font-medium text-gray-900 capitalize">{operation.type}</p>
                      <p className="text-sm text-gray-500">{operation.sourcePath}</p>
                      {operation.targetPath && (
                        <p className="text-sm text-gray-500">→ {operation.targetPath}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        {operation.filesProcessed} / {operation.filesCount} files
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatDate(operation.startTime)}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(operation.status)}`}>
                        {operation.status.replace('_', ' ')}
                      </span>
                      {operation.endTime && (
                        <span className="text-xs text-gray-500">
                          {getDuration(operation.startTime, operation.endTime)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {operation.error && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-800">
                    Error: {operation.error}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Operation Details Modal */}
      {selectedOperation && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setSelectedOperation(null)}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Operation Details</h3>
                  <button
                    onClick={() => setSelectedOperation(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Type</p>
                    <p className="text-sm text-gray-900 capitalize">{selectedOperation.type}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500">Status</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedOperation.status)}`}>
                      {selectedOperation.status.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500">Source Path</p>
                    <p className="text-sm text-gray-900">{selectedOperation.sourcePath}</p>
                  </div>
                  
                  {selectedOperation.targetPath && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">Target Path</p>
                      <p className="text-sm text-gray-900">{selectedOperation.targetPath}</p>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500">Files</p>
                    <p className="text-sm text-gray-900">
                      {selectedOperation.filesProcessed} / {selectedOperation.filesCount} processed
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500">Start Time</p>
                    <p className="text-sm text-gray-900">{formatDate(selectedOperation.startTime)}</p>
                  </div>
                  
                  {selectedOperation.endTime && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">End Time</p>
                      <p className="text-sm text-gray-900">{formatDate(selectedOperation.endTime)}</p>
                    </div>
                  )}
                  
                  {selectedOperation.error && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">Error</p>
                      <p className="text-sm text-red-600">{selectedOperation.error}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
