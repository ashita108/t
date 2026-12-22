import React from 'react';
import { Clock, MapPin, DollarSign, Car, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Violation } from '../App';

interface ViolationCardProps {
  violation: Violation;
  onStatusUpdate: (id: string, status: 'pending' | 'processed' | 'paid') => void;
}

const ViolationCard: React.FC<ViolationCardProps> = ({ violation, onStatusUpdate }) => {
  const getViolationIcon = (type: string) => {
    switch (type) {
      case 'speeding':
        return <Car className="w-5 h-5" />;
      case 'red_light':
        return <AlertTriangle className="w-5 h-5" />;
      case 'wrong_lane':
        return <Car className="w-5 h-5" />;
      case 'no_parking':
        return <XCircle className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getViolationColor = (type: string) => {
    switch (type) {
      case 'speeding':
        return 'text-red-400 bg-red-900/20';
      case 'red_light':
        return 'text-orange-400 bg-orange-900/20';
      case 'wrong_lane':
        return 'text-yellow-400 bg-yellow-900/20';
      case 'no_parking':
        return 'text-blue-400 bg-blue-900/20';
      default:
        return 'text-gray-400 bg-gray-900/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-900/20 text-yellow-400';
      case 'processed':
        return 'bg-blue-900/20 text-blue-400';
      case 'paid':
        return 'bg-green-900/20 text-green-400';
      default:
        return 'bg-gray-900/20 text-gray-400';
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${getViolationColor(violation.violationType)}`}>
            {getViolationIcon(violation.violationType)}
          </div>
          <div>
            <h3 className="font-semibold text-lg capitalize">
              {violation.violationType.replace('_', ' ')} Violation
            </h3>
            <p className="text-gray-400 text-sm">ID: {violation.id}</p>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(violation.status)}`}>
          {violation.status}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* License Plate */}
          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="text-center">
              <div className="bg-white text-black font-bold text-xl px-4 py-2 rounded inline-block border-2 border-blue-600">
                {violation.licensePlate}
              </div>
              <p className="text-gray-400 text-sm mt-2">License Plate</p>
            </div>
          </div>

          {/* Violation Details */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-gray-300">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm">
                {new Date(violation.timestamp).toLocaleString()}
              </span>
            </div>
            
            <div className="flex items-center space-x-3 text-gray-300">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span className="text-sm">{violation.location}</span>
            </div>
            
            <div className="flex items-center space-x-3 text-gray-300">
              <DollarSign className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-semibold text-green-400">
                Fine: ${violation.fine}
              </span>
            </div>

            {violation.speed && violation.speedLimit && (
              <div className="bg-red-900/20 p-3 rounded-lg">
                <div className="text-sm text-red-400">
                  Speed: {violation.speed} mph (Limit: {violation.speedLimit} mph)
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {violation.speed - violation.speedLimit} mph over limit
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {/* Evidence Image */}
          <div className="bg-gray-900 p-2 rounded-lg">
            <img
              src={violation.imageUrl}
              alt="Violation evidence"
              className="w-full h-32 object-cover rounded"
            />
            <p className="text-gray-400 text-xs mt-2 text-center">
              Captured evidence
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            {violation.status === 'pending' && (
              <button
                onClick={() => onStatusUpdate(violation.id, 'processed')}
                className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Process Violation</span>
              </button>
            )}
            
            {violation.status === 'processed' && (
              <button
                onClick={() => onStatusUpdate(violation.id, 'paid')}
                className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <DollarSign className="w-4 h-4" />
                <span>Mark as Paid</span>
              </button>
            )}
            
            {violation.status === 'paid' && (
              <div className="w-full flex items-center justify-center space-x-2 bg-green-900/20 text-green-400 px-4 py-2 rounded-lg">
                <CheckCircle className="w-4 h-4" />
                <span>Fine Paid</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViolationCard;