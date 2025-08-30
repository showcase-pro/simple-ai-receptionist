import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, TrendingUp, Clock, Users, Filter, Download, RefreshCw, PhoneIncoming } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockCalls, mockStats, chartData, weeklyData } from '../data/mockData';

const Dashboard = () => {
  const [calls, setCalls] = useState(mockCalls);
  const [isSimulating, setIsSimulating] = useState(false);
  const [filter, setFilter] = useState('all');
  
  // Simulate incoming call
  const simulateCall = () => {
    setIsSimulating(true);
    
    const newCall = {
      id: calls.length + 1,
      time: 'Just now',
      phoneNumber: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      duration: `${Math.floor(Math.random() * 5)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      status: 'handling',
      summary: 'AI is currently handling this call...',
      sentiment: 'neutral',
      caller: 'Incoming Caller',
      intent: 'Processing...'
    };
    
    setCalls([newCall, ...calls]);
    
    // Simulate call completion after 3 seconds
    setTimeout(() => {
      setCalls(prev => prev.map(call => 
        call.id === newCall.id 
          ? {
              ...call,
              status: 'handled',
              summary: 'Customer asked about service availability in their area',
              sentiment: 'positive',
              intent: 'Service Inquiry'
            }
          : call
      ));
      setIsSimulating(false);
    }, 3000);
  };
  
  const filteredCalls = filter === 'all' ? calls : calls.filter(call => call.intent === filter);
  
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Real-time overview of your AI receptionist performance</p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Calls Today</p>
                <p className="text-3xl font-bold text-gray-900">{mockStats.totalCallsToday}</p>
                <p className="text-sm text-green-600 mt-1">↑ 12% from yesterday</p>
              </div>
              <Phone className="h-12 w-12 text-primary opacity-20" />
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
                <p className="text-sm text-gray-600">Response Rate</p>
                <p className="text-3xl font-bold text-green-600">{mockStats.responseRate}%</p>
                <p className="text-sm text-gray-600 mt-1">All calls answered</p>
              </div>
              <TrendingUp className="h-12 w-12 text-green-600 opacity-20" />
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
                <p className="text-sm text-gray-600">Avg Duration</p>
                <p className="text-3xl font-bold text-gray-900">{mockStats.avgDuration}</p>
                <p className="text-sm text-gray-600 mt-1">Per call</p>
              </div>
              <Clock className="h-12 w-12 text-blue-600 opacity-20" />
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
                <p className="text-sm text-gray-600">Satisfaction</p>
                <p className="text-3xl font-bold text-purple-600">{mockStats.satisfactionRate}%</p>
                <p className="text-sm text-gray-600 mt-1">Positive sentiment</p>
              </div>
              <Users className="h-12 w-12 text-purple-600 opacity-20" />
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
            <h3 className="text-lg font-semibold mb-4">Call Volume Today</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="calls" stroke="#8B5CF6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="card"
          >
            <h3 className="text-lg font-semibold mb-4">Weekly Overview</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip />
                <Bar dataKey="calls" fill="#A78BFA" />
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
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Recent Calls</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={simulateCall}
                disabled={isSimulating}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <PhoneIncoming className="h-4 w-4 mr-2" />
                {isSimulating ? 'Handling Call...' : 'Simulate Call'}
              </button>
              
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Calls</option>
                <option value="Appointment Booking">Appointments</option>
                <option value="General Inquiry">Inquiries</option>
                <option value="Sales Lead">Sales Leads</option>
              </select>
              
              <button className="p-2 text-gray-600 hover:text-primary transition-colors">
                <RefreshCw className="h-5 w-5" />
              </button>
              
              <button className="p-2 text-gray-600 hover:text-primary transition-colors">
                <Download className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Time</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Caller</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Phone</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Duration</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Intent</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Summary</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCalls.map((call) => (
                  <motion.tr
                    key={call.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-3 px-4 text-sm text-gray-600">{call.time}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 font-medium">{call.caller}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{call.phoneNumber}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{call.duration}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                        {call.intent}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">{call.summary}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        call.status === 'handled' 
                          ? 'bg-green-100 text-green-700'
                          : call.status === 'handling'
                          ? 'bg-yellow-100 text-yellow-700 animate-pulse'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {call.status === 'handling' ? 'Handling...' : 'Handled'}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;