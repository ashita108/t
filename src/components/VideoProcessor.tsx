import React, { useRef, useState } from 'react';
import { Play, Pause, Upload, Camera, Zap, AlertTriangle } from 'lucide-react';
import { Violation } from '../App';

interface VideoProcessorProps {
  isMonitoring: boolean;
  currentFrame: number;
  totalFrames: number;
  onStartMonitoring: () => void;
  onStopMonitoring: () => void;
  recentViolations: Violation[];
}

const VideoProcessor: React.FC<VideoProcessorProps> = ({
  isMonitoring,
  currentFrame,
  totalFrames,
  onStartMonitoring,
  onStopMonitoring,
  recentViolations
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [videoSrc, setVideoSrc] = useState<string>('');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const progress = (currentFrame / totalFrames) * 100;

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-gray-800 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Camera className="w-5 h-5 text-red-400" />
                  <h3 className="font-semibold">Live Video Feed</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${isMonitoring ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></div>
                  <span className="text-sm text-gray-400">
                    {isMonitoring ? 'Recording' : 'Stopped'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="aspect-video bg-gray-900 relative">
              {videoSrc ? (
                <video
                  src={videoSrc}
                  className="w-full h-full object-cover"
                  controls={false}
                  autoPlay
                  muted
                  loop
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <Camera className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                    <p className="text-gray-400 mb-4">No video feed active</p>
                    <button
                      onClick={handleUploadClick}
                      className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors mx-auto"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Upload Video</span>
                    </button>
                  </div>
                </div>
              )}
              
              {/* AI Detection Overlay */}
              {isMonitoring && (
                <div className="absolute inset-0 pointer-events-none">
                  {/* Simulated detection boxes */}
                  <div className="absolute top-1/4 left-1/3 w-20 h-12 border-2 border-green-400 rounded">
                    <div className="bg-green-400 text-black text-xs px-1 absolute -top-5 left-0">
                      Vehicle
                    </div>
                  </div>
                  <div className="absolute top-1/2 right-1/4 w-24 h-14 border-2 border-yellow-400 rounded">
                    <div className="bg-yellow-400 text-black text-xs px-1 absolute -top-5 left-0">
                      Monitoring
                    </div>
                  </div>
                  {recentViolations.length > 0 && (
                    <div className="absolute bottom-1/4 left-1/4 w-28 h-16 border-2 border-red-500 rounded animate-pulse">
                      <div className="bg-red-500 text-white text-xs px-1 absolute -top-5 left-0">
                        VIOLATION
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Processing Info */}
            <div className="p-4 bg-gray-750">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Frame Processing</span>
                <span className="text-sm font-mono">{currentFrame}/{totalFrames}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={isMonitoring ? onStopMonitoring : onStartMonitoring}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                    isMonitoring
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {isMonitoring ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}</span>
                </button>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                
                <button
                  onClick={handleUploadClick}
                  className="flex items-center space-x-2 px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Video</span>
                </button>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-400">Processing Speed</div>
                <div className="font-semibold">10 FPS</div>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time Detection Panel */}
        <div className="space-y-4">
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="w-5 h-5 text-yellow-400" />
              <h3 className="font-semibold">AI Detection Status</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">License Plate Recognition</span>
                <span className={`text-sm ${isMonitoring ? 'text-green-400' : 'text-gray-500'}`}>
                  {isMonitoring ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Traffic Rule Engine</span>
                <span className={`text-sm ${isMonitoring ? 'text-green-400' : 'text-gray-500'}`}>
                  {isMonitoring ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Speed Detection</span>
                <span className={`text-sm ${isMonitoring ? 'text-green-400' : 'text-gray-500'}`}>
                  {isMonitoring ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>

          {/* Recent Violations */}
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h3 className="font-semibold">Recent Violations</h3>
            </div>
            
            {recentViolations.length === 0 ? (
              <p className="text-gray-400 text-sm">No violations detected</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {recentViolations.map(violation => (
                  <div key={violation.id} className="bg-gray-700 p-3 rounded">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-mono text-sm text-blue-400">
                        {violation.licensePlate}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(violation.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="text-sm text-gray-300 capitalize">
                      {violation.violationType.replace('_', ' ')}
                    </div>
                    <div className="text-sm text-red-400 font-semibold">
                      ${violation.fine}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoProcessor;