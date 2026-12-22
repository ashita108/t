import React, { useState } from 'react';
import { DollarSign, Filter, Search, TrendingUp, TrendingDown } from 'lucide-react';
import { Violation } from '../App';

interface FineManagerProps {
  violations: Violation[];
  onStatusUpdate: (id: string, status: 'pending' | 'processed' | 'paid') => void;
}

const FineManager: React.FC<FineManagerProps> = ({ violations, onStatusUpdate }) => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'processed' | 'paid'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredViolations = violations.filter(violation => {
    const matchesStatus = filterStatus === 'all' || violation.status === filterStatus;
    const matchesSearch = violation.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         violation.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalFines = violations.reduce((sum, v) => sum + v.fine, 0);
  const collectedFines = violations.filter(v => v.status === 'paid').reduce((sum, v) => sum + v.fine, 0);
  const pendingFines = violations.filter(v => v.status !== 'paid').reduce((sum, v) => sum + v.fine, 0);
  const collectionRate = violations.length > 0 ? (collectedFines / totalFines) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Fine Management</h2>
        <div className="text-sm text-gray-400">
          {filteredViolations.length} of {violations.length} violations
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Total Fines</span>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400">
            ${totalFines.toLocaleString()}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Collected</span>
            <DollarSign className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-blue-400">
            ${collectedFines.toLocaleString()}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Pending</span>
            <TrendingDown className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-yellow-400">
            ${pendingFines.toLocaleString()}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Collection Rate</span>
          </div>
          <div className="text-3xl font-bold text-purple-400">
            {collectionRate.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 p-4 rounded-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processed">Processed</option>
              <option value="paid">Paid</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2 flex-1">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by license plate or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white flex-1"
            />
          </div>
        </div>
      </div>

      {/* Fine List */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-700 text-left">
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  License Plate
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Violation
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Fine
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {filteredViolations.map((violation) => (
                <tr key={violation.id} className="hover:bg-gray-750">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-mono text-blue-400">{violation.licensePlate}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-300 capitalize">
                      {violation.violationType.replace('_', ' ')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-300">{violation.location}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-300">
                      {new Date(violation.timestamp).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-400">
                      ${violation.fine}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      violation.status === 'pending' 
                        ? 'bg-yellow-900/20 text-yellow-400'
                        : violation.status === 'processed'
                        ? 'bg-blue-900/20 text-blue-400'
                        : 'bg-green-900/20 text-green-400'
                    }`}>
                      {violation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {violation.status === 'pending' && (
                      <button
                        onClick={() => onStatusUpdate(violation.id, 'processed')}
                        className="text-blue-400 hover:text-blue-300 mr-2"
                      >
                        Process
                      </button>
                    )}
                    {violation.status === 'processed' && (
                      <button
                        onClick={() => onStatusUpdate(violation.id, 'paid')}
                        className="text-green-400 hover:text-green-300"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredViolations.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No violations found</p>
            <p className="text-sm">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FineManager;