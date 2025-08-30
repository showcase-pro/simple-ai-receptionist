import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, TrendingUp, Clock, Users, Filter, Download, RefreshCw, PhoneIncoming, Bell, X, CheckCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockCalls, mockStats, chartData, weeklyData } from '../data/mockData';
import { generateRandomCall, generateStatsFromCalls } from '../data/callGenerator';

const Dashboard = () => {
  const [calls, setCalls] = useState(mockCalls);
  const [isSimulating, setIsSimulating] = useState(false);
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState(mockStats);
  const [notifications, setNotifications] = useState([]);
  const [autoGenerate, setAutoGenerate] = useState(true);
  
  // Auto-generate calls every 15-30 seconds
  useEffect(() => {
    if (!autoGenerate) return;
    
    const interval = setInterval(() => {
      const newCall = generateRandomCall();
      const notification = {
        id: Date.now(),
        type: 'call',
        message: `New call from ${newCall.caller}`,
        time: new Date().toLocaleTimeString()
      };
      
      setCalls(prev => {
        const updated = [newCall, ...prev.slice(0, 19)]; // Keep last 20 calls
        setStats(generateStatsFromCalls(updated));
        return updated;
      });
      
      setNotifications(prev => [notification, ...prev.slice(0, 4)]); // Keep last 5 notifications
      
      // Auto-remove notification after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, 5000);
    }, Math.random() * 15000 + 15000); // Random interval 15-30 seconds
    
    return () => clearInterval(interval);
  }, [autoGenerate]);
  
  // Simulate incoming call
  const simulateCall = () => {
    setIsSimulating(true);
    
    const newCall = generateRandomCall();
    newCall.status = 'handling';
    newCall.summary = 'AI is currently handling this call...';
    newCall.intent = 'Processing...';
    
    setCalls(prev => [newCall, ...prev]);
    
    const notification = {
      id: Date.now(),
      type: 'call',
      message: `Incoming call from ${newCall.phoneNumber}`,
      time: new Date().toLocaleTimeString()
    };
    
    setNotifications(prev => [notification, ...prev.slice(0, 4)]);
    
    // Simulate call completion after 3 seconds
    setTimeout(() => {
      const completedCall = generateRandomCall();
      setCalls(prev => prev.map(call => 
        call.id === newCall.id ? { ...completedCall, id: newCall.id, time: 'Just now' } : call
      ));
      setStats(generateStatsFromCalls(calls));
      setIsSimulating(false);
      
      // Update notification
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, 3000);
    }, 3000);
  };
  
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  
  const filteredCalls = filter === 'all' ? calls : calls.filter(call => call.intent === filter);
  
  return (
    <div className="min-h-screen py-8 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Neural Dashboard</h1>
              <p className="text-white/80 mt-2 text-sm sm:text-base">Real-time overview of your AI receptionist performance</p>
            </div>
            <div className="flex items-center space-x-2 px-3 sm:px-4 py-2 glass-effect rounded-lg self-start sm:self-auto border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white text-sm font-medium">Live Demo Active</span>
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">Calls Today</p>
                <p className="text-3xl font-bold gradient-text">{stats.totalCallsToday}</p>
                <p className="text-sm text-cyan-400 mt-1">↑ 12% from yesterday</p>
              </div>
              <Phone className="h-12 w-12 text-cyan-400 opacity-30" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">Response Rate</p>
                <p className="text-3xl font-bold text-green-400">{stats.responseRate}%</p>
                <p className="text-sm text-white/60 mt-1">All calls answered</p>
              </div>
              <TrendingUp className="h-12 w-12 text-green-400 opacity-30" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">Avg Duration</p>
                <p className="text-3xl font-bold gradient-text">{stats.avgDuration}</p>
                <p className="text-sm text-white/60 mt-1">Per call</p>
              </div>
              <Clock className="h-12 w-12 text-blue-400 opacity-30" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">Satisfaction</p>
                <p className="text-3xl font-bold text-purple-400">{stats.satisfactionRate}%</p>
                <p className="text-sm text-white/60 mt-1">Positive sentiment</p>
              </div>
              <Users className="h-12 w-12 text-purple-400 opacity-30" />
            </div>
          </motion.div>
        </div>
        
        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="card"
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Call Volume Today</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="calls" stroke="#06b6d4" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="card"
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Weekly Overview</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <Tooltip />
                <Bar dataKey="calls" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
        
        {/* Recent Calls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="card"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <h3 className="text-lg font-semibold text-white">Recent Calls</h3>
              <div className="flex items-center space-x-2">
                <span className="text-xs sm:text-sm text-white/70">Auto-generate calls:</span>
                <button
                  onClick={() => setAutoGenerate(!autoGenerate)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoGenerate ? 'bg-cyan-500' : 'bg-white/30'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoGenerate ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={simulateCall}
                disabled={isSimulating}
                className="px-3 sm:px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center text-sm"
              >
                <PhoneIncoming className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{isSimulating ? 'Handling Call...' : 'Simulate Call'}</span>
                <span className="sm:hidden">{isSimulating ? 'Handling...' : 'Simulate'}</span>
              </button>
              
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 sm:px-4 py-2 modern-input rounded-lg text-white text-sm bg-white/10 cursor-pointer"
                style={{
                  colorScheme: 'dark'
                }}
              >
                <option value="all" className="bg-gray-800 text-white">All Calls</option>
                <option value="Appointment Booking" className="bg-gray-800 text-white">Appointments</option>
                <option value="General Inquiry" className="bg-gray-800 text-white">Inquiries</option>
                <option value="Sales Lead" className="bg-gray-800 text-white">Sales Leads</option>
              </select>
              
              <button className="p-2 text-white/70 hover:text-cyan-400 transition-colors">
                <RefreshCw className="h-5 w-5" />
              </button>
              
              <button className="p-2 text-white/70 hover:text-cyan-400 transition-colors">
                <Download className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto -mx-6 sm:mx-0">
            <div className="inline-block min-w-full px-6 sm:px-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80">Time</th>
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80">Caller</th>
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80 hidden md:table-cell">Phone</th>
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80 hidden sm:table-cell">Duration</th>
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80">Intent</th>
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80 hidden lg:table-cell">Summary</th>
                  <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-white/80">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCalls.map((call) => (
                  <motion.tr
                    key={call.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-white/10 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm text-white/60 whitespace-nowrap">{call.time}</td>
                    <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm text-white font-medium max-w-24 sm:max-w-none truncate">{call.caller}</td>
                    <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm text-white/60 hidden md:table-cell">{call.phoneNumber}</td>
                    <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm text-white/60 hidden sm:table-cell">{call.duration}</td>
                    <td className="py-3 px-2 sm:px-4">
                      <span className="px-1 sm:px-2 py-1 text-xs font-medium bg-cyan-400/20 text-cyan-400 rounded-full block sm:inline max-w-20 sm:max-w-none truncate">
                        {call.intent}
                      </span>
                    </td>
                    <td className="py-3 px-2 sm:px-4 text-xs sm:text-sm text-white/60 max-w-xs truncate hidden lg:table-cell">{call.summary}</td>
                    <td className="py-3 px-2 sm:px-4">
                      <span className={`px-1 sm:px-2 py-1 text-xs font-medium rounded-full ${
                        call.status === 'handled' 
                          ? 'bg-green-400/20 text-green-400'
                          : call.status === 'handling'
                          ? 'bg-yellow-400/20 text-yellow-400 animate-pulse'
                          : 'bg-white/20 text-white/70'
                      }`}>
                        {call.status === 'handling' ? 'Handling...' : 'Handled'}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Live Notifications */}
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.8 }}
            className="fixed top-24 right-4 glass-effect rounded-lg shadow-lg border border-white/20 p-4 min-w-80 z-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <p className="font-medium text-white">{notification.message}</p>
                  <p className="text-xs text-white/60">{notification.time}</p>
                </div>
              </div>
              <button
                onClick={() => removeNotification(notification.id)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-white/60 hover:text-white" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      
    </div>
  );
};

export default Dashboard;