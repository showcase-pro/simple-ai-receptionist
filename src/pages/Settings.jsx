import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Phone, Clock, MessageSquare, Globe, Volume2, Calendar, Mail, Database } from 'lucide-react';
import { mockSettings } from '../data/mockData';

const Settings = () => {
  const [settings, setSettings] = useState(mockSettings);
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);
  
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };
  
  const tabs = [
    { id: 'general', label: 'General', icon: Phone },
    { id: 'greeting', label: 'Greeting & Voice', icon: MessageSquare },
    { id: 'hours', label: 'Business Hours', icon: Clock },
    { id: 'integrations', label: 'Integrations', icon: Database }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Configure your AI receptionist</p>
        </div>
        
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 px-4 text-sm font-medium transition-colors flex items-center justify-center ${
                    activeTab === tab.id
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Settings Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-lg shadow-sm p-6"
        >
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name
                </label>
                <input
                  type="text"
                  value={settings.businessName}
                  onChange={(e) => setSettings({...settings, businessName: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your AI Phone Number
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={settings.phoneNumber}
                    readOnly
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg"
                  />
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Copy
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-1">Forward your existing number or use this one</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => setSettings({...settings, language: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                </select>
              </div>
            </div>
          )}
          
          {activeTab === 'greeting' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Greeting Message
                </label>
                <textarea
                  value={settings.greeting}
                  onChange={(e) => setSettings({...settings, greeting: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-sm text-gray-600 mt-1">This is what callers hear first</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Voice Style
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Professional', 'Friendly', 'Casual'].map((style) => (
                    <button
                      key={style}
                      onClick={() => setSettings({...settings, voiceStyle: style})}
                      className={`py-2 px-4 rounded-lg border-2 transition-colors ${
                        settings.voiceStyle === style
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  After Hours Message
                </label>
                <textarea
                  value={settings.afterHoursMessage}
                  onChange={(e) => setSettings({...settings, afterHoursMessage: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Volume2 className="h-5 w-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Test Voice</p>
                    <p className="text-sm text-gray-600">Preview how your AI sounds</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  Play Sample
                </button>
              </div>
            </div>
          )}
          
          {activeTab === 'hours' && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">Set your business hours for each day</p>
              
              {Object.entries(settings.businessHours).map(([day, hours]) => (
                <div key={day} className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="font-medium text-gray-700 capitalize w-32">{day}</span>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={hours.open}
                      onChange={(e) => setSettings({
                        ...settings,
                        businessHours: {
                          ...settings.businessHours,
                          [day]: {...hours, open: e.target.value}
                        }
                      })}
                      className="px-3 py-1 border border-gray-300 rounded text-sm w-24"
                      placeholder="Open"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                      type="text"
                      value={hours.close}
                      onChange={(e) => setSettings({
                        ...settings,
                        businessHours: {
                          ...settings.businessHours,
                          [day]: {...hours, close: e.target.value}
                        }
                      })}
                      className="px-3 py-1 border border-gray-300 rounded text-sm w-24"
                      placeholder="Close"
                    />
                  </div>
                </div>
              ))}
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Tip:</strong> Your AI receptionist works 24/7. Business hours are used to provide appropriate responses to callers.
                </p>
              </div>
            </div>
          )}
          
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="font-medium">Calendar Integration</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.calendar}
                        onChange={(e) => setSettings({
                          ...settings,
                          integrations: {...settings.integrations, calendar: e.target.checked}
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">Book appointments directly to your calendar</p>
                </div>
                
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Database className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="font-medium">CRM Integration</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.crm}
                        onChange={(e) => setSettings({
                          ...settings,
                          integrations: {...settings.integrations, crm: e.target.checked}
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">Sync call data with your CRM</p>
                </div>
                
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="font-medium">Email Notifications</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.email}
                        onChange={(e) => setSettings({
                          ...settings,
                          integrations: {...settings.integrations, email: e.target.checked}
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">Get email summaries of important calls</p>
                </div>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-900">
                  <strong>Coming Soon:</strong> Slack, Microsoft Teams, Salesforce, and more integrations.
                </p>
              </div>
            </div>
          )}
        </motion.div>
        
        {/* Save Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors flex items-center"
          >
            <Save className="h-5 w-5 mr-2" />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
        
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg"
          >
            Settings saved successfully!
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Settings;