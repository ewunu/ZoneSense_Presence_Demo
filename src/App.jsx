import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp, Activity, Shield, MapPin, Clock, AlertTriangle, CheckCircle, BarChart3, Eye, Zap, Target, ArrowUp, ArrowDown, Download, RefreshCw } from 'lucide-react';

const EventAnalyticsDashboard = () => {
  const [activeTab, setActiveTab] = useState('realtime');
  const [currentDataset, setCurrentDataset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedDay, setSelectedDay] = useState('Mon');

  // Add global style to prevent horizontal scroll
  React.useEffect(() => {
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';
    return () => {
      document.body.style.overflowX = '';
      document.documentElement.style.overflowX = '';
    };
  }, []);
  
  // Four different datasets representing 30-second snapshots
  const datasets = [
    {
      // Dataset 1 - Peak Morning Activity
      metrics: {
        occupancy: 1140,
        density: 2.3,
        entryRate: 4.2,
        safetyStatus: 'GOOD'
      },
      hourlyTraffic: [
        { time: '09:00', entries: 120, exits: 20, occupancy: 100 },
        { time: '10:00', entries: 280, exits: 50, occupancy: 330 },
        { time: '11:00', entries: 350, exits: 80, occupancy: 600 },
        { time: '12:00', entries: 420, exits: 150, occupancy: 870 },
        { time: '13:00', entries: 180, exits: 200, occupancy: 850 },
        { time: '14:00', entries: 320, exits: 140, occupancy: 1030 },
        { time: '15:00', entries: 290, exits: 180, occupancy: 1140 },
        { time: '16:00', entries: 250, exits: 280, occupancy: 1110 },
        { time: '17:00', entries: 180, exits: 350, occupancy: 940 },
      ],
      zones: [
        { name: 'Main Hall', value: 340, max: 400 },
        { name: 'Exhibit A', value: 180, max: 200 },
        { name: 'Exhibit B', value: 95, max: 150 },
        { name: 'Food Court', value: 420, max: 600 }
      ],
      densityHeat: [
        { zone: 'Entry Hall', density: 3.2, status: 'warning' },
        { zone: 'Main Floor', density: 2.1, status: 'normal' },
        { zone: 'Exhibit A', density: 4.5, status: 'critical' },
        { zone: 'Exhibit B', density: 1.8, status: 'normal' },
        { zone: 'Stage', density: 2.8, status: 'busy' },
        { zone: 'Exit', density: 1.2, status: 'normal' },
      ],
      queues: [
        { location: 'Registration', current: 12, avg: 8, waitMin: 3.5 },
        { location: 'Food Court', current: 25, avg: 18, waitMin: 6.2 },
        { location: 'Info Desk', current: 5, avg: 4, waitMin: 1.8 },
        { location: 'Coat Check', current: 8, avg: 6, waitMin: 2.1 },
      ]
    },
    {
      // Dataset 2 - Mid-Day Rush
      metrics: {
        occupancy: 1320,
        density: 2.7,
        entryRate: 5.8,
        safetyStatus: 'GOOD'
      },
      hourlyTraffic: [
        { time: '09:00', entries: 120, exits: 20, occupancy: 100 },
        { time: '10:00', entries: 280, exits: 50, occupancy: 330 },
        { time: '11:00', entries: 380, exits: 90, occupancy: 620 },
        { time: '12:00', entries: 460, exits: 140, occupancy: 940 },
        { time: '13:00', entries: 220, exits: 180, occupancy: 980 },
        { time: '14:00', entries: 380, exits: 160, occupancy: 1200 },
        { time: '15:00', entries: 340, exits: 190, occupancy: 1350 },
        { time: '16:00', entries: 280, exits: 290, occupancy: 1340 },
        { time: '17:00', entries: 190, exits: 360, occupancy: 1170 },
      ],
      zones: [
        { name: 'Main Hall', value: 380, max: 400 },
        { name: 'Exhibit A', value: 195, max: 200 },
        { name: 'Exhibit B', value: 128, max: 150 },
        { name: 'Food Court', value: 510, max: 600 }
      ],
      densityHeat: [
        { zone: 'Entry Hall', density: 3.8, status: 'warning' },
        { zone: 'Main Floor', density: 2.9, status: 'busy' },
        { zone: 'Exhibit A', density: 4.8, status: 'critical' },
        { zone: 'Exhibit B', density: 2.4, status: 'normal' },
        { zone: 'Stage', density: 3.5, status: 'warning' },
        { zone: 'Exit', density: 1.5, status: 'normal' },
      ],
      queues: [
        { location: 'Registration', current: 18, avg: 8, waitMin: 5.2 },
        { location: 'Food Court', current: 34, avg: 18, waitMin: 8.1 },
        { location: 'Info Desk', current: 9, avg: 4, waitMin: 3.2 },
        { location: 'Coat Check', current: 12, avg: 6, waitMin: 3.8 },
      ]
    },
    {
      // Dataset 3 - Afternoon Steady State
      metrics: {
        occupancy: 980,
        density: 2.0,
        entryRate: 3.4,
        safetyStatus: 'EXCELLENT'
      },
      hourlyTraffic: [
        { time: '09:00', entries: 120, exits: 20, occupancy: 100 },
        { time: '10:00', entries: 280, exits: 50, occupancy: 330 },
        { time: '11:00', entries: 340, exits: 85, occupancy: 585 },
        { time: '12:00', entries: 410, exits: 160, occupancy: 835 },
        { time: '13:00', entries: 170, exits: 210, occupancy: 795 },
        { time: '14:00', entries: 290, exits: 150, occupancy: 935 },
        { time: '15:00', entries: 260, exits: 200, occupancy: 995 },
        { time: '16:00', entries: 220, exits: 270, occupancy: 945 },
        { time: '17:00', entries: 165, exits: 340, occupancy: 770 },
      ],
      zones: [
        { name: 'Main Hall', value: 295, max: 400 },
        { name: 'Exhibit A', value: 158, max: 200 },
        { name: 'Exhibit B', value: 82, max: 150 },
        { name: 'Food Court', value: 365, max: 600 }
      ],
      densityHeat: [
        { zone: 'Entry Hall', density: 2.6, status: 'busy' },
        { zone: 'Main Floor', density: 1.8, status: 'normal' },
        { zone: 'Exhibit A', density: 3.9, status: 'warning' },
        { zone: 'Exhibit B', density: 1.6, status: 'normal' },
        { zone: 'Stage', density: 2.4, status: 'normal' },
        { zone: 'Exit', density: 1.4, status: 'normal' },
      ],
      queues: [
        { location: 'Registration', current: 8, avg: 8, waitMin: 2.4 },
        { location: 'Food Court', current: 19, avg: 18, waitMin: 4.8 },
        { location: 'Info Desk', current: 3, avg: 4, waitMin: 1.2 },
        { location: 'Coat Check', current: 6, avg: 6, waitMin: 1.8 },
      ]
    },
    {
      // Dataset 4 - Evening Wind Down
      metrics: {
        occupancy: 750,
        density: 1.6,
        entryRate: 2.1,
        safetyStatus: 'EXCELLENT'
      },
      hourlyTraffic: [
        { time: '09:00', entries: 120, exits: 20, occupancy: 100 },
        { time: '10:00', entries: 280, exits: 50, occupancy: 330 },
        { time: '11:00', entries: 330, exits: 90, occupancy: 570 },
        { time: '12:00', entries: 400, exits: 165, occupancy: 805 },
        { time: '13:00', entries: 160, exits: 220, occupancy: 745 },
        { time: '14:00', entries: 280, exits: 170, occupancy: 855 },
        { time: '15:00', entries: 250, exits: 210, occupancy: 895 },
        { time: '16:00', entries: 210, exits: 310, occupancy: 795 },
        { time: '17:00', entries: 145, exits: 390, occupancy: 550 },
      ],
      zones: [
        { name: 'Main Hall', value: 235, max: 400 },
        { name: 'Exhibit A', value: 122, max: 200 },
        { name: 'Exhibit B', value: 68, max: 150 },
        { name: 'Food Court', value: 285, max: 600 }
      ],
      densityHeat: [
        { zone: 'Entry Hall', density: 2.1, status: 'normal' },
        { zone: 'Main Floor', density: 1.5, status: 'normal' },
        { zone: 'Exhibit A', density: 3.2, status: 'warning' },
        { zone: 'Exhibit B', density: 1.3, status: 'normal' },
        { zone: 'Stage', density: 1.9, status: 'normal' },
        { zone: 'Exit', density: 1.8, status: 'normal' },
      ],
      queues: [
        { location: 'Registration', current: 4, avg: 8, waitMin: 1.5 },
        { location: 'Food Court', current: 14, avg: 18, waitMin: 3.2 },
        { location: 'Info Desk', current: 2, avg: 4, waitMin: 0.8 },
        { location: 'Coat Check', current: 15, avg: 6, waitMin: 4.5 },
      ]
    }
  ];

  // Static data for Analytics and Executive tabs
  const dwellTimeDistribution = [
    { range: '0-2 min', count: 245 },
    { range: '2-5 min', count: 428 },
    { range: '5-10 min', count: 356 },
    { range: '10-20 min', count: 189 },
    { range: '20+ min', count: 82 },
  ];

  const zoneEngagementData = [
    { zone: 'Booth A', engagement: 85, dwell: 240, returns: 45, interactions: 120 },
    { zone: 'Booth B', engagement: 72, dwell: 180, returns: 32, interactions: 95 },
    { zone: 'Booth C', engagement: 91, dwell: 280, returns: 58, interactions: 145 },
    { zone: 'Stage Area', engagement: 68, dwell: 420, returns: 28, interactions: 85 },
    { zone: 'Networking', engagement: 78, dwell: 320, returns: 67, interactions: 180 },
    { zone: 'Food Court', engagement: 55, dwell: 150, returns: 89, interactions: 45 },
  ];

  const peakHoursData = [
    { hour: '9-10', Mon: 240, Tue: 280, Wed: 260 },
    { hour: '10-11', Mon: 380, Tue: 420, Wed: 390 },
    { hour: '11-12', Mon: 520, Tue: 560, Wed: 540 },
    { hour: '12-13', Mon: 420, Tue: 380, Wed: 410 },
    { hour: '13-14', Mon: 480, Tue: 520, Wed: 500 },
    { hour: '14-15', Mon: 540, Tue: 580, Wed: 560 },
    { hour: '15-16', Mon: 480, Tue: 460, Wed: 490 },
    { hour: '16-17', Mon: 320, Tue: 340, Wed: 330 },
  ];

  const radarMetrics = [
    { metric: 'Traffic', value: 85, fullMark: 100 },
    { metric: 'Engagement', value: 78, fullMark: 100 },
    { metric: 'Dwell Time', value: 72, fullMark: 100 },
    { metric: 'Conversion', value: 68, fullMark: 100 },
    { metric: 'Satisfaction', value: 91, fullMark: 100 },
  ];

  // Cycle through datasets every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentDataset((prev) => (prev + 1) % 4);
        setIsTransitioning(false);
      }, 300);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const currentData = datasets[currentDataset];

  const getDensityColor = (status) => {
    const colors = {
      normal: '#10b981',
      busy: '#f59e0b',
      warning: '#f97316',
      critical: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const OccupancyGauge = ({ value, max, title, icon: Icon }) => {
    const percentage = (value / max) * 100;
    const getColor = () => {
      if (percentage < 60) return '#10b981';
      if (percentage < 80) return '#f59e0b';
      return '#ef4444';
    };

    return (
      <div className={`relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {Icon && <Icon className="w-5 h-5 text-gray-600" />}
            <div className="text-sm font-semibold text-gray-700">{title}</div>
          </div>
          <div className="text-xs text-gray-500">Live</div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold text-gray-900">{value}</div>
            <div className="text-xs text-gray-500 mt-1">of {max} capacity</div>
          </div>
          <div className="relative w-20 h-20">
            <svg viewBox="0 0 100 100" className="transform -rotate-90">
              <circle cx="50" cy="50" r="35" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke={getColor()}
                strokeWidth="8"
                strokeDasharray={`${percentage * 2.2} 220`}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-lg font-bold" style={{ color: getColor() }}>
                {percentage.toFixed(0)}%
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const MetricCard = ({ title, value, subtitle, trend, icon: Icon, gradient }) => (
    <div className={`relative overflow-hidden rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100 ${gradient || 'bg-white'} ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 bg-white bg-opacity-80 rounded-lg">
            {Icon && <Icon className="w-6 h-6 text-gray-700" />}
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
              trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {trend > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div className="text-sm font-medium text-gray-600 mb-1">{title}</div>
        <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 transition-all duration-500">{value}</div>
        {subtitle && <div className="text-xs sm:text-sm text-gray-500">{subtitle}</div>}
      </div>
    </div>
  );

  const InsightCard = ({ type, title, description }) => {
    const config = {
      success: { 
        icon: CheckCircle, 
        bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50', 
        borderColor: 'border-green-200',
        iconColor: 'text-green-600'
      },
      warning: { 
        icon: AlertTriangle, 
        bgColor: 'bg-gradient-to-br from-yellow-50 to-amber-50', 
        borderColor: 'border-yellow-200',
        iconColor: 'text-yellow-600'
      },
      info: { 
        icon: Zap, 
        bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50', 
        borderColor: 'border-blue-200',
        iconColor: 'text-blue-600'
      },
      target: { 
        icon: Target, 
        bgColor: 'bg-gradient-to-br from-purple-50 to-violet-50', 
        borderColor: 'border-purple-200',
        iconColor: 'text-purple-600'
      }
    };
    
    const { icon: Icon, bgColor, borderColor, iconColor } = config[type] || config.info;
    
    return (
      <div className={`${bgColor} border ${borderColor} rounded-xl p-4 hover:shadow-md transition-all`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 bg-white rounded-lg ${iconColor}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900 mb-1">{title}</div>
            <div className="text-sm text-gray-600">{description}</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-x-hidden" style={{ maxWidth: '100vw', overflowX: 'hidden' }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm w-full overflow-x-hidden">
        <div className="w-full px-3 sm:px-4 md:px-6 py-3 sm:py-4 max-w-[100vw]" style={{ maxWidth: '100vw' }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">ZoneSense Presence</h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Event Analytics</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                LIVE
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-3 sm:px-4 md:px-6 py-4 sm:py-6 max-w-[100vw] overflow-x-hidden">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-4 sm:mb-6 bg-white p-1.5 rounded-xl shadow-sm border border-gray-200 w-full">
          <button
            onClick={() => setActiveTab('realtime')}
            className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'realtime'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            Real-Time Operations
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
              activeTab === 'analytics'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Analytics & Insights
          </button>
          <button
            onClick={() => setActiveTab('executive')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
              activeTab === 'executive'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Eye className="w-4 h-4" />
            Executive Summary
          </button>
        </div>

        {/* Real-Time Operations Dashboard */}
        {activeTab === 'realtime' && (
          <div className="space-y-4 sm:space-y-6">
            {/* Top Section: 4 cards in 1 row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <MetricCard
                title="Current Occupancy"
                value={currentData.metrics.occupancy.toLocaleString()}
                subtitle={`${((currentData.metrics.occupancy / 1500) * 100).toFixed(0)}% of capacity`}
                icon={Users}
                gradient="bg-gradient-to-br from-blue-50 to-indigo-50"
              />
              <MetricCard
                title="Average Density"
                value={`${currentData.metrics.density} p/m²`}
                subtitle="Normal range"
                icon={Activity}
                gradient="bg-gradient-to-br from-green-50 to-emerald-50"
              />
              <MetricCard
                title="Entry Rate"
                value={`${currentData.metrics.entryRate}/min`}
                subtitle="People per minute"
                icon={TrendingUp}
                gradient="bg-gradient-to-br from-purple-50 to-violet-50"
              />
              <MetricCard
                title="Safety Status"
                value={currentData.metrics.safetyStatus}
                subtitle="All zones monitored"
                icon={Shield}
                gradient="bg-gradient-to-br from-green-50 to-teal-50"
              />
            </div>

            {/* Middle Section: Entry/Exit Flow and Density (2x1) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Live Traffic Flow */}
              <div className={`bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 transition-all duration-500 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Entry/Exit Flow</h2>
                    <p className="text-sm text-gray-500 mt-1">Today's traffic patterns</p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded"></div>
                      <span className="text-gray-600">Entries</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded"></div>
                      <span className="text-gray-600">Exits</span>
                    </div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={280} className="max-w-full">
                  <AreaChart data={currentData.hourlyTraffic}>
                    <defs>
                      <linearGradient id="colorEntries" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExits" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Area type="monotone" dataKey="entries" stroke="#3b82f6" strokeWidth={2} fill="url(#colorEntries)" />
                    <Area type="monotone" dataKey="exits" stroke="#ef4444" strokeWidth={2} fill="url(#colorExits)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Density Heat Map */}
              <div className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-500 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Real-Time Density by Zone</h2>
                  <p className="text-sm text-gray-500 mt-1">People per square meter</p>
                </div>
                <div className="space-y-3 mb-4">
                  {currentData.densityHeat.map((item, idx) => (
                    <div key={idx} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-sm text-gray-700">{item.zone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900">{item.density} p/m²</span>
                          <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${
                            item.status === 'critical' ? 'bg-red-100 text-red-700' :
                            item.status === 'warning' ? 'bg-orange-100 text-orange-700' :
                            item.status === 'busy' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-100 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500 group-hover:opacity-80"
                          style={{
                            width: `${(item.density / 5) * 100}%`,
                            backgroundColor: getDensityColor(item.status)
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-600">Normal</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                    <span className="text-gray-600">Busy</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 bg-orange-500 rounded"></div>
                    <span className="text-gray-600">Warning</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span className="text-gray-600">Critical</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Zone Occupancy and Queue Status (2x1) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Occupancy Gauges */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Zone Occupancy Levels</h2>
                  <div className="text-xs text-gray-500">Updated 30s ago</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentData.zones.map((zone, idx) => (
                    <OccupancyGauge 
                      key={idx}
                      value={zone.value} 
                      max={zone.max} 
                      title={zone.name} 
                      icon={MapPin} 
                    />
                  ))}
                </div>
              </div>

              {/* Queue Monitoring */}
              <div className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-500 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Queue Status & Wait Times</h2>
                  <p className="text-sm text-gray-500 mt-1">Real-time queue monitoring</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {currentData.queues.map((queue, idx) => (
                    <div key={idx} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="font-semibold text-gray-900">{queue.location}</span>
                        </div>
                        <div className="text-2xl font-bold text-blue-600">{queue.current}</div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          <div>Avg: {queue.avg}</div>
                          <div>people</div>
                        </span>
                        <span className="font-semibold text-gray-700">Wait: ~{queue.waitMin} min</span>
                      </div>
                      <div className="mt-3 bg-blue-100 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((queue.current / (queue.avg * 2)) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics & Insights Dashboard - 2x2 Grid */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Dwell Time Distribution */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">Dwell Time Distribution</h2>
                <p className="text-sm text-gray-500 mt-1">How long attendees spend in zones</p>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={dwellTimeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="range" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Zone Engagement Scores */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">Zone Engagement Scores</h2>
                <p className="text-sm text-gray-500 mt-1">Composite engagement metrics</p>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={zoneEngagementData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" domain={[0, 100]} stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis dataKey="zone" type="category" width={100} stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Bar dataKey="engagement" fill="#10b981" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Peak Hours Analysis */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Peak Hours Analysis</h2>
                  <p className="text-sm text-gray-500 mt-1">Traffic patterns by day</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedDay('Mon')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedDay === 'Mon'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Monday
                  </button>
                  <button
                    onClick={() => setSelectedDay('Tue')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedDay === 'Tue'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Tuesday
                  </button>
                  <button
                    onClick={() => setSelectedDay('Wed')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedDay === 'Wed'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Wednesday
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={peakHoursData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="hour" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey={selectedDay} 
                    stroke="#3b82f6" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#3b82f6' }}
                    name={selectedDay === 'Mon' ? 'Monday' : selectedDay === 'Tue' ? 'Tuesday' : 'Wednesday'}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Detailed Metrics Table */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">Zone Performance Metrics</h2>
                <p className="text-sm text-gray-500 mt-1">Detailed breakdown by zone</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Zone</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Score</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Dwell</th>
                    </tr>
                  </thead>
                  <tbody>
                    {zoneEngagementData.map((zone, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4 font-medium text-sm text-gray-900">{zone.zone}</td>
                        <td className="py-3 px-4 text-right">
                          <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-bold ${
                            zone.engagement >= 80 ? 'bg-green-100 text-green-700' : 
                            zone.engagement >= 70 ? 'bg-yellow-100 text-yellow-700' : 
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {zone.engagement}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-sm text-gray-600">{zone.dwell}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Executive Summary Dashboard */}
        {activeTab === 'executive' && (
          <div className="space-y-6">
            {/* Top Row: 4 cards in 1 row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Attendance"
                value="3,247"
                subtitle="85% of registrations"
                trend={8.5}
                icon={Users}
                gradient="bg-gradient-to-br from-blue-50 to-indigo-50"
              />
              <MetricCard
                title="Avg Engagement"
                value="76.8"
                subtitle="Across all zones"
                trend={5.2}
                icon={Target}
                gradient="bg-gradient-to-br from-purple-50 to-violet-50"
              />
              <MetricCard
                title="Peak Occupancy"
                value="1,240"
                subtitle="at 2:30 PM"
                trend={-2.1}
                icon={TrendingUp}
                gradient="bg-gradient-to-br from-green-50 to-emerald-50"
              />
              <MetricCard
                title="Satisfaction"
                value="91%"
                subtitle="Net Promoter Score"
                trend={3.8}
                icon={CheckCircle}
                gradient="bg-gradient-to-br from-green-50 to-teal-50"
              />
            </div>

            {/* Middle Row: Performance Radar and Cumulative Attendance (2x1) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Overall Performance Radar */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Overall Event Performance</h2>
                  <p className="text-sm text-gray-500 mt-1">Key metrics scored 0-100</p>
                </div>
                <ResponsiveContainer width="100%" height={320}>
                  <RadarChart data={radarMetrics}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="metric" style={{ fontSize: '12px', fill: '#6b7280' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} style={{ fontSize: '11px', fill: '#9ca3af' }} />
                    <Radar name="Performance" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} strokeWidth={2} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Cumulative Attendance */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Cumulative Attendance Trend</h2>
                  <p className="text-sm text-gray-500 mt-1">Growth throughout the day</p>
                </div>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={currentData.hourlyTraffic}>
                    <defs>
                      <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Area type="monotone" dataKey="occupancy" stroke="#6366f1" strokeWidth={2} fill="url(#colorOccupancy)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bottom Row: Key Insights and Safety Status (2x1) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Key Insights */}
              <div>
                <div className="mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Key Insights & Recommendations</h2>
                  <p className="text-sm text-gray-500 mt-1">Actionable findings from today's data</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InsightCard
                    type="success"
                    title="High Engagement in Booth C"
                    description="Engagement score of 91 with 280s avg dwell time. Consider replicating setup."
                  />
                  <InsightCard
                    type="warning"
                    title="Exhibit A High Density Alert"
                    description="Current density 4.5 p/m² approaching critical threshold. Action needed."
                  />
                  <InsightCard
                    type="info"
                    title="Peak Traffic Pattern"
                    description="Consistent peak 2-3 PM. Optimize staff scheduling for this window."
                  />
                  <InsightCard
                    type="target"
                    title="Food Court Optimization"
                    description="Lower engagement (55) despite high traffic. Improve service speed."
                  />
                </div>
              </div>

              {/* Safety Compliance */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200 h-full">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Safety & Compliance Status</h2>
                  <p className="text-sm text-gray-600 mt-1">All systems operational</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex flex-col items-center text-center gap-2 mb-2">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <div className="font-bold text-gray-900 text-sm">Capacity Compliance</div>
                    </div>
                    <div className="text-xs text-gray-600 text-center">76% of maximum capacity</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex flex-col items-center text-center gap-2 mb-2">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <div className="font-bold text-gray-900 text-sm">Exit Accessibility</div>
                    </div>
                    <div className="text-xs text-gray-600 text-center">All emergency routes clear</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex flex-col items-center text-center gap-2 mb-2">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <div className="font-bold text-gray-900 text-sm">Evacuation Time</div>
                    </div>
                    <div className="text-xs text-gray-600 text-center">4.2 minutes estimate (Good)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="w-full px-3 sm:px-4 md:px-6 py-4 sm:py-6 max-w-[100vw] overflow-x-hidden">
        <div className="text-center text-xs sm:text-sm text-gray-500 border-t border-gray-200 pt-4 sm:pt-6">
          <p className="font-medium">Powered by ZoneSense Presence</p>
          <p className="mt-1">Data refreshed every 30 seconds</p>
        </div>
      </div>
    </div>
  );
};

export default EventAnalyticsDashboard;