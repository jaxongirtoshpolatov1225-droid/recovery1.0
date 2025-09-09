import { useState, useEffect } from 'react';
import { 
  Search, 
  Archive, 
  History, 
  Settings, 
  HardDrive, 
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';
import { historyApi } from '../services/api';
import { RecoveryOperation } from '../types';

const Dashboard = () => {
  const [stats, setStats] = useState<Record<string, number>>({});
  const [recentOperations, setRecentOperations] = useState<RecoveryOperation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, operationsData] = await Promise.all([
          historyApi.getStats(),
          historyApi.getOperations()
        ]);
        setStats(statsData);
        setRecentOperations(operationsData.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success-600" />;
      case 'failed':
        return <AlertTriangle className="h-4 w-4 text-danger-600" />;
      case 'in_progress':
        return <Clock className="h-4 w-4 text-warning-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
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
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome to Recovery 1.0 - Your file recovery and backup management solution
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Search className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Operations</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_operations || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completed</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.completed_operations || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Files Processed</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_files || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Archive className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Backups</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_backups || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Search className="h-6 w-6 text-primary-600 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Scan for Files</p>
              <p className="text-sm text-gray-500">Find deleted files</p>
            </div>
          </button>

          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Archive className="h-6 w-6 text-primary-600 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Create Backup</p>
              <p className="text-sm text-gray-500">Backup your files</p>
            </div>
          </button>

          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <History className="h-6 w-6 text-primary-600 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900">View History</p>
              <p className="text-sm text-gray-500">Check operations</p>
            </div>
          </button>

          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Settings className="h-6 w-6 text-primary-600 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Settings</p>
              <p className="text-sm text-gray-500">Configure app</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Operations */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Operations</h2>
        {recentOperations.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No recent operations</p>
        ) : (
          <div className="space-y-3">
            {recentOperations.map((operation) => (
              <div key={operation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(operation.status)}
                  <div>
                    <p className="font-medium text-gray-900 capitalize">{operation.type}</p>
                    <p className="text-sm text-gray-500">{operation.sourcePath}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(operation.status)}`}>
                    {operation.status.replace('_', ' ')}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(operation.startTime).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
