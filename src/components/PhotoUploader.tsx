import React, { useRef, useState } from 'react';
import { Upload, Image, X, Camera, AlertTriangle, CheckCircle } from 'lucide-react';
import { Violation } from '../App';

interface PhotoUploaderProps {
  onViolationDetected: (violation: Violation) => void;
}

const PhotoUploader: React.FC<PhotoUploaderProps> = ({ onViolationDetected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<string[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        setUploadedImages(prev => [...prev, url]);
        
        // Simulate AI analysis
        analyzeImage(url);
      }
    });
  };

  const analyzeImage = async (imageUrl: string) => {
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
    
    // Simulate violation detection (70% chance of finding a violation)
    if (Math.random() < 0.7) {
      const violationTypes = ['speeding', 'red_light', 'wrong_lane', 'no_parking'] as const;
      const locations = ['Main St & 1st Ave', 'Highway 101', 'Park Avenue', 'Downtown Center', 'School Zone'];
      const licensePlates = ['ABC-123', 'XYZ-789', 'DEF-456', 'GHI-012', 'JKL-345', 'MNO-678'];
      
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
        id: `photo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        licensePlate,
        violationType,
        location,
        fine,
        speed,
        speedLimit,
        imageUrl,
        status: 'pending'
      };

      onViolationDetected(newViolation);
      setAnalysisResults(prev => [...prev, `Violation detected: ${licensePlate} - ${violationType.replace('_', ' ')}`]);
    } else {
      setAnalysisResults(prev => [...prev, 'No violations detected in this image']);
    }
    
    setIsAnalyzing(false);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => {
      const newImages = [...prev];
      URL.revokeObjectURL(newImages[index]);
      newImages.splice(index, 1);
      return newImages;
    });
    
    setAnalysisResults(prev => {
      const newResults = [...prev];
      newResults.splice(index, 1);
      return newResults;
    });
  };

  const clearAll = () => {
    uploadedImages.forEach(url => URL.revokeObjectURL(url));
    setUploadedImages([]);
    setAnalysisResults([]);
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Image className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold">Photo Analysis</h3>
        </div>
        
        <div 
          onClick={handleUploadClick}
          className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-gray-500 transition-colors cursor-pointer"
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-300 mb-2">Upload traffic photos for violation analysis</p>
          <p className="text-gray-500 text-sm">Supports JPG, PNG, WebP formats</p>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
        
        {uploadedImages.length > 0 && (
          <div className="mt-4 flex justify-between items-center">
            <span className="text-sm text-gray-400">
              {uploadedImages.length} image(s) uploaded
            </span>
            <button
              onClick={clearAll}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Analysis Status */}
      {isAnalyzing && (
        <div className="bg-gray-800 p-4 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400"></div>
            <span className="text-blue-400">Analyzing images with AI...</span>
          </div>
          <div className="mt-2 text-sm text-gray-400">
            Processing license plates and detecting violations
          </div>
        </div>
      )}

      {/* Uploaded Images Grid */}
      {uploadedImages.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h4 className="font-semibold mb-4">Uploaded Images</h4>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {uploadedImages.map((imageUrl, index) => (
              <div key={index} className="relative group">
                <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={`Uploaded ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Remove button */}
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  
                  {/* Analysis overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-center text-white">
                      <Camera className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">AI Analysis</p>
                    </div>
                  </div>
                </div>
                
                {/* Analysis Result */}
                {analysisResults[index] && (
                  <div className="mt-2 p-2 bg-gray-700 rounded text-sm">
                    <div className="flex items-center space-x-2">
                      {analysisResults[index].includes('Violation detected') ? (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      )}
                      <span className={analysisResults[index].includes('Violation detected') ? 'text-red-400' : 'text-green-400'}>
                        {analysisResults[index]}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Instructions */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h4 className="font-semibold mb-3">AI Analysis Capabilities</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>License plate recognition</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Speed limit violation detection</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Red light running detection</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Wrong lane usage detection</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Illegal parking detection</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Automatic fine calculation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoUploader;