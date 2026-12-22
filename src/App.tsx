import React, { useState, useEffect, useRef } from 'react';
import { Camera, AlertTriangle, DollarSign, Clock, Car, Eye, Download, Play, Pause, Image } from 'lucide-react';
import VideoProcessor from './components/VideoProcessor';
import ViolationCard from './components/ViolationCard';
import Dashboard from './components/Dashboard';
import FineManager from './components/FineManager';
import PhotoUploader from './components/PhotoUploader';

export interface Violation {
  id: string;
  timestamp: string;
  licensePlate: string;
  violationType: 'speeding' | 'red_light' | 'wrong_lane' | 'no_parking';
  location: string;
  fine: number;
  speed?: number;
  speedLimit?: number;
  imageUrl: string;
  status: 'pending' | 'processed' | 'paid';
}

function App() {
  const [violations, setViolations] = useState<Violation[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [totalFrames] = useState(1000);
  const [activeTab, setActiveTab] = useState<'monitor' | 'photo' | 'violations' | 'fines' | 'dashboard'>('monitor');

  // Simulate real-time violation detection
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      setCurrentFrame(prev => {
        const newFrame = prev + 1;
        
        // Simulate violation detection (random occurrence)
        if (Math.random() < 0.15) { // 15% chance per frame
          const violationTypes = ['speeding', 'red_light', 'wrong_lane', 'no_parking'] as const;
          const locations = ['Main St & 1st Ave', 'Highway 101', 'Park Avenue', 'Downtown Center'];
          const licensePlates = ['ABC-123', 'XYZ-789', 'DEF-456', 'GHI-012', 'JKL-345'];
          
          const violationType = violationTypes[Math.floor(Math.random() * violationTypes.length)];
          const location = locations[Math.floor(Math.random() * locations.length)];
          const licensePlate = licensePlates[Math.floor(Math.random() * licensePlates.length)];
          
          let fine = 0;
          let speed, speedLimit;
          
          switch (violationType) {
            case 'speeding':
              speedLimit = 35;
              speed = 35 + Math.floor(Math.random() * 25) + 10;
              fine = Math.min(500, 50 + (speed - speedLimit) * 10);
              break;
            case 'red_light':
              fine = 250;
              break;
            case 'wrong_lane':
              fine = 150;
              break;
            case 'no_parking':
              fine = 100;
              break;
          }

          const newViolation: Violation = {
            id: `v-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            licensePlate,
            violationType,
            location,
            fine,
            speed,
            speedLimit,
            imageUrl: `https://images.pexels.com/photos/${Math.random() > 0.5 ? '120049' : '210019'}/pexels-photo-${Math.random() > 0.5 ? '120049' : '210019'}.jpeg?auto=compress&cs=tinysrgb&w=400`,
            status: 'pending'
          };

          setViolations(prev => [newViolation, ...prev]);
        }
        
        return newFrame > totalFrames ? 1 : newFrame;
      });
    }, 100); // Process 10 frames per second

    return () => clearInterval(interval);
  }, [isMonitoring, totalFrames]);

  const handleStartMonitoring = () => {
    setIsMonitoring(true);
  };

  const handleStopMonitoring = () => {
    setIsMonitoring(false);
  };

  const handleViolationDetected = (violation: Violation) => {
    setViolations(prev => [violation, ...prev]);
  };

  const updateViolationStatus = (id: string, status: 'pending' | 'processed' | 'paid') => {
    setViolations(prev => 
      prev.map(v => v.id === id ? { ...v, status } : v)
    );
  };

  const exportViolations = () => {
    const csvContent = [
      ['ID', 'Timestamp', 'License Plate', 'Violation Type', 'Location', 'Fine', 'Status'].join(','),
      ...violations.map(v => [
        v.id,
        v.timestamp,
        v.licensePlate,
        v.violationType,
        v.location,
        v.fine,
        v.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `traffic_violations_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = {
    totalViolations: violations.length,
    totalFines: violations.reduce((sum, v) => sum + v.fine, 0),
    pendingViolations: violations.filter(v => v.status === 'pending').length,
    processedViolations: violations.filter(v => v.status === 'processed').length
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-red-600 p-2 rounded-lg">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Traffic Violation Detection System</h1>
              <p className="text-gray-400 text-sm">Real-time monitoring & enforcement</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gray-700 px-3 py-2 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${isMonitoring ? 'bg-green-500' : 'bg-gray-500'}`}></div>
              <span className="text-sm">{isMonitoring ? 'Monitoring' : 'Offline'}</span>
            </div>
            
            <button
              onClick={exportViolations}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700 px-6">
        <div className="flex space-x-8">
          {[
            { id: 'monitor', label: 'Live Monitor', icon: Eye },
            { id: 'photo', label: 'Photo Analysis', icon: Image },
            { id: 'violations', label: 'Violations', icon: AlertTriangle },
            { id: 'fines', label: 'Fine Management', icon: DollarSign },
            { id: 'dashboard', label: 'Analytics', icon: Car }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-red-500 text-red-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Stats Bar */}
      <div className="bg-gray-800 px-6 py-4 border-b border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-700 p-3 rounded-lg">
            <div className="text-2xl font-bold text-red-400">{stats.totalViolations}</div>
            <div className="text-sm text-gray-400">Total Violations</div>
          </div>
          <div className="bg-gray-700 p-3 rounded-lg">
            <div className="text-2xl font-bold text-green-400">${stats.totalFines.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Total Fines</div>
          </div>
          <div className="bg-gray-700 p-3 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">{stats.pendingViolations}</div>
            <div className="text-sm text-gray-400">Pending Review</div>
          </div>
          <div className="bg-gray-700 p-3 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">{stats.processedViolations}</div>
            <div className="text-sm text-gray-400">Processed</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="p-6">
        {activeTab === 'monitor' && (
          <VideoProcessor
            isMonitoring={isMonitoring}
            currentFrame={currentFrame}
            totalFrames={totalFrames}
            onStartMonitoring={handleStartMonitoring}
            onStopMonitoring={handleStopMonitoring}
            recentViolations={violations.slice(0, 5)}
          />
        )}

        {activeTab === 'photo' && (
          <PhotoUploader onViolationDetected={handleViolationDetected} />
        )}

        {activeTab === 'violations' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recent Violations</h2>
              <div className="text-sm text-gray-400">
                {violations.length} violations detected
              </div>
            </div>
            
            <div className="grid gap-4">
              {violations.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No violations detected yet</p>
                  <p className="text-sm">Start monitoring to detect traffic violations</p>
                </div>
              ) : (
                violations.map(violation => (
                  <ViolationCard
                    key={violation.id}
                    violation={violation}
                    onStatusUpdate={updateViolationStatus}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'fines' && (
          <FineManager
            violations={violations}
            onStatusUpdate={updateViolationStatus}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard violations={violations} />
        )}
      </main>
    </div>
  );
}

export default App;