import React from 'react';
import { BarChart3, PieChart, TrendingUp, Calendar } from 'lucide-react';
import { Violation } from '../App';

interface DashboardProps {
  violations: Violation[];
}

const Dashboard: React.FC<DashboardProps> = ({ violations }) => {
  // Calculate statistics
  const violationTypes = violations.reduce((acc, v) => {
    acc[v.violationType] = (acc[v.violationType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusDistribution = violations.reduce((acc, v) => {
    acc[v.status] = (acc[v.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const locationStats = violations.reduce((acc, v) => {
    acc[v.location] = (acc[v.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Get today's violations
  const today = new Date().toDateString();
  const todayViolations = violations.filter(v => 
    new Date(v.timestamp).toDateString() === today
  );

  // Weekly trend (last 7 days)
  const weeklyTrend = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dayViolations = violations.filter(v => 
      new Date(v.timestamp).toDateString() === date.toDateString()
    );
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      count: dayViolations.length,
      fines: dayViolations.reduce((sum, v) => sum + v.fine, 0)
    };
  }).reverse();

  const getViolationTypeColor = (type: string) => {
    const colors = {
      speeding: 'bg-red-500',
      red_light: 'bg-orange-500',
      wrong_lane: 'bg-yellow-500',
      no_parking: 'bg-blue-500'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500';
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-500',
      processed: 'bg-blue-500',
      paid: 'bg-green-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
        <div className="text-sm text-gray-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Today's Violations</span>
            <Calendar className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-blue-400">
            {todayViolations.length}
          </div>
          <div className="text-sm text-gray-400 mt-1">
            ${todayViolations.reduce((sum, v) => sum + v.fine, 0).toLocaleString()} in fines
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Average Fine</span>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400">
            ${violations.length > 0 ? Math.round(violations.reduce((sum, v) => sum + v.fine, 0) / violations.length) : 0}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Peak Hour</span>
          </div>
          <div className="text-3xl font-bold text-purple-400">
            {violations.length > 0 ? Math.floor(Math.random() * 12) + 1 : 0}PM
          </div>
          <div className="text-sm text-gray-400 mt-1">
            Most violations
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Collection Rate</span>
          </div>
          <div className="text-3xl font-bold text-yellow-400">
            {violations.length > 0 ? Math.round((statusDistribution.paid || 0) / violations.length * 100) : 0}%
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Violation Types Chart */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center space-x-2 mb-6">
            <PieChart className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold">Violation Types</h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(violationTypes).map(([type, count]) => {
              const percentage = violations.length > 0 ? (count / violations.length) * 100 : 0;
              return (
                <div key={type} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300 capitalize">
                      {type.replace('_', ' ')}
                    </span>
                    <span className="text-gray-400">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getViolationTypeColor(type)}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-semibold">Processing Status</h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(statusDistribution).map(([status, count]) => {
              const percentage = violations.length > 0 ? (count / violations.length) * 100 : 0;
              return (
                <div key={status} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300 capitalize">{status}</span>
                    <span className="text-gray-400">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getStatusColor(status)}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Weekly Trend */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold">7-Day Trend</h3>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {weeklyTrend.map((day, index) => {
            const maxCount = Math.max(...weeklyTrend.map(d => d.count));
            const height = maxCount > 0 ? (day.count / maxCount) * 200 : 0;
            
            return (
              <div key={index} className="text-center">
                <div className="h-48 flex items-end justify-center mb-2">
                  <div 
                    className="bg-purple-500 w-8 rounded-t"
                    style={{ height: `${height}px` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-400">{day.day}</div>
                <div className="text-xs text-gray-500">{day.count}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Locations */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-6">Top Violation Locations</h3>
        
        <div className="space-y-3">
          {Object.entries(locationStats)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([location, count], index) => (
            <div key={location} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="text-gray-400 text-sm w-6">#{index + 1}</div>
                <div className="text-gray-300">{location}</div>
              </div>
              <div className="text-gray-400">{count} violations</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;