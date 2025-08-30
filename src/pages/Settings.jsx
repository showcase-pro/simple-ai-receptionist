import { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Phone, Clock, MessageSquare, Globe, Volume2, Calendar, Mail, Database, Play, Copy, Check, Brain, Cpu, Network } from 'lucide-react';
import { mockSettings } from '../data/mockData';
import { SettingsContext } from '../context/SettingsContext';

const Settings = () => {
  const { settings, updateSettings } = useContext(SettingsContext);
  // Ensure localSettings always has the full structure
  const [localSettings, setLocalSettings] = useState(() => {
    return { ...mockSettings, ...(settings || {}) };
  });
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Debug log for activeTab changes
  useEffect(() => {
    console.log('Active tab changed to:', activeTab);
    console.log('Current localSettings:', localSettings);
  }, [activeTab]);
  
  // Force update function to debug rendering
  const handleTabClick = (tabId) => {
    console.log('=== TAB CLICK DEBUG ===');
    console.log('Clicking tab:', tabId);
    console.log('Current activeTab before:', activeTab);
    setActiveTab(tabId);
    console.log('Set activeTab to:', tabId);
  };

  useEffect(() => {
    if (settings) {
      // Merge settings with mockSettings to ensure all properties exist
      setLocalSettings({ ...mockSettings, ...settings });
    }
  }, [settings]);
  
  const handleSave = () => {
    updateSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCopyPhone = () => {
    if (localSettings.phoneNumber) {
      navigator.clipboard.writeText(localSettings.phoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePlaySample = () => {
    if (isPlaying || !localSettings.greeting) return;
    
    setIsPlaying(true);
    const utterance = new SpeechSynthesisUtterance(localSettings.greeting);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    const setVoiceStyle = () => {
      const voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        if (localSettings.voiceStyle === 'Professional') {
          utterance.voice = voices.find(v => v.name.includes('Microsoft') || v.name.includes('Google')) || voices[0];
        } else if (localSettings.voiceStyle === 'Friendly') {
          utterance.voice = voices.find(v => v.name.includes('Female') || v.name.includes('Woman')) || voices[1] || voices[0];
        } else {
          utterance.voice = voices[Math.floor(Math.random() * voices.length)];
        }
      }
    };
    
    if (speechSynthesis.getVoices().length === 0) {
      speechSynthesis.onvoiceschanged = setVoiceStyle;
    } else {
      setVoiceStyle();
    }
    
    utterance.onend = () => setIsPlaying(false);
    speechSynthesis.speak(utterance);
  };

  const hasChanges = () => {
    if (!settings || !localSettings) return false;
    return JSON.stringify(localSettings) !== JSON.stringify(settings);
  };
  
  const tabs = [
    { id: 'general', label: 'General', icon: Phone },
    { id: 'greeting', label: 'Greeting & Voice', icon: MessageSquare },
    { id: 'hours', label: 'Business Hours', icon: Clock },
    { id: 'integrations', label: 'Integrations', icon: Database }
  ];
  
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Neural Settings</h1>
              <p className="text-sm sm:text-base text-white/70 mt-1">Configure your Neural AI receptionist</p>
            </div>
          </div>
          
          {hasChanges() && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-xl p-3 border border-cyan-400/30"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-white/90">Neural network detecting changes...</span>
              </div>
            </motion.div>
          )}
        </div>
        
        {/* Tabs */}
        <div className="modern-card rounded-2xl mb-6">
          <div className="flex overflow-x-auto border-b border-white/10">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Tab button clicked:', tab.id);
                    setActiveTab(tab.id);
                  }}
                  className={`relative z-10 flex-shrink-0 py-3 px-3 sm:px-4 text-xs sm:text-sm font-medium transition-all flex items-center justify-center whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? 'text-cyan-400 border-b-2 border-cyan-400 bg-cyan-400/10'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 pointer-events-none" />
                  <span className="hidden sm:inline pointer-events-none">{tab.label}</span>
                  <span className="sm:hidden pointer-events-none">{tab.label.split(' ')[0]}</span>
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
          transition={{ duration: 0.3 }}
          className="modern-card rounded-2xl p-4 sm:p-6"
        >
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  <Cpu className="w-4 h-4 inline mr-2 text-cyan-400" />
                  Business Name
                </label>
                <input
                  type="text"
                  value={localSettings.businessName || ''}
                  onChange={(e) => setLocalSettings(prev => ({...prev, businessName: e.target.value}))}
                  className="w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40"
                  placeholder="Enter your business name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  <Phone className="w-4 h-4 inline mr-2 text-cyan-400" />
                  Your Neural AI Phone Number
                </label>
                <div className="glass-effect rounded-xl p-4 border border-white/20">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                    <input
                      type="text"
                      value={localSettings.phoneNumber || ''}
                      readOnly
                      className="flex-1 px-3 sm:px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm sm:text-base text-white font-mono"
                    />
                    <button 
                      type="button"
                      onClick={handleCopyPhone}
                      className="px-3 sm:px-4 py-2 accent-gradient text-white rounded-lg hover:shadow-lg transition-all text-sm sm:text-base flex items-center justify-center"
                    >
                      {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <p className="text-sm text-white/60 mt-2">
                    <Network className="w-3 h-3 inline mr-1" />
                    Forward your existing number or use this neural-enhanced line
                  </p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  <Globe className="w-4 h-4 inline mr-2 text-cyan-400" />
                  Neural Language Processing
                </label>
                <select
                  value={localSettings.language || 'English'}
                  onChange={(e) => setLocalSettings(prev => ({...prev, language: e.target.value}))}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white cursor-pointer relative z-10 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  style={{
                    colorScheme: 'dark',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                    backgroundSize: '16px'
                  }}
                >
                  <option value="English" className="bg-gray-800 text-white">English (Neural Enhanced)</option>
                  <option value="Spanish" className="bg-gray-800 text-white">Spanish (Neural Enhanced)</option>
                  <option value="French" className="bg-gray-800 text-white">French (Neural Enhanced)</option>
                  <option value="German" className="bg-gray-800 text-white">German (Neural Enhanced)</option>
                  <option value="Korean" className="bg-gray-800 text-white">Korean (Neural Enhanced)</option>
                  <option value="Japanese" className="bg-gray-800 text-white">Japanese (Neural Enhanced)</option>
                </select>
              </div>
            </div>
          )}
          
          {activeTab === 'greeting' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-2 text-cyan-400" />
                  Neural Greeting Message
                </label>
                <textarea
                  value={localSettings.greeting || ''}
                  onChange={(e) => setLocalSettings(prev => ({...prev, greeting: e.target.value}))}
                  rows={4}
                  className="w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40"
                  placeholder="Enter your neural AI greeting message..."
                />
                <p className="text-sm text-white/60 mt-2">
                  <Brain className="w-3 h-3 inline mr-1" />
                  This neural-enhanced message is what callers hear first
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  Neural Voice Style
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { name: 'Professional', desc: 'Business-ready tone' },
                    { name: 'Friendly', desc: 'Warm and welcoming' },
                    { name: 'Casual', desc: 'Relaxed and approachable' }
                  ].map((style) => (
                    <button
                      key={style.name}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setLocalSettings(prev => ({...prev, voiceStyle: style.name}));
                      }}
                      className={`relative py-3 px-3 sm:px-4 rounded-xl border-2 transition-all text-sm sm:text-base cursor-pointer ${
                        localSettings.voiceStyle === style.name
                          ? 'border-cyan-400 bg-cyan-400/20 text-cyan-400 glow-effect'
                          : 'border-white/20 hover:border-white/40 text-white/80 hover:text-white'
                      }`}
                    >
                      <div className="font-medium pointer-events-none">{style.name}</div>
                      <div className="text-xs opacity-70 mt-1 pointer-events-none">{style.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">
                  <Clock className="w-4 h-4 inline mr-2 text-cyan-400" />
                  After Hours Neural Response
                </label>
                <textarea
                  value={localSettings.afterHoursMessage || ''}
                  onChange={(e) => setLocalSettings(prev => ({...prev, afterHoursMessage: e.target.value}))}
                  rows={3}
                  className="w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40"
                  placeholder="Neural AI after-hours message..."
                />
              </div>
              
              <div className="glass-effect rounded-xl p-4 border border-white/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                  <div className="flex items-center">
                    <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center mr-3">
                      <Volume2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-medium text-white">Neural Voice Test</p>
                      <p className="text-xs sm:text-sm text-white/60">Preview your AI's neural voice synthesis</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={handlePlaySample}
                    disabled={isPlaying}
                    className={`px-4 py-2 rounded-xl font-medium transition-all text-sm flex items-center ${
                      isPlaying 
                        ? 'bg-white/20 text-white/60 cursor-not-allowed'
                        : 'accent-gradient text-white hover:shadow-lg hover:scale-105'
                    }`}
                  >
                    <Play className={`w-4 h-4 mr-2 ${isPlaying ? 'animate-pulse' : ''}`} />
                    {isPlaying ? 'Playing...' : 'Play Sample'}
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'hours' && (
            <div className="space-y-4">
              <div className="glass-effect rounded-xl p-4 border border-cyan-400/30 mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <p className="text-sm text-white/90 font-medium">Neural Operating Hours</p>
                </div>
                <p className="text-xs text-white/70">Configure business hours for context-aware neural responses</p>
              </div>
              
              {localSettings.businessHours && Object.entries(localSettings.businessHours).map(([day, hours]) => (
                <div key={day} className="glass-effect rounded-xl p-4 border border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                    <span className="text-sm sm:text-base font-medium text-white capitalize w-full sm:w-32">{day}</span>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={hours.open}
                        onChange={(e) => setLocalSettings(prev => ({
                          ...prev,
                          businessHours: {
                            ...prev.businessHours,
                            [day]: {...hours, open: e.target.value}
                          }
                        }))}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-xs sm:text-sm w-20 sm:w-24 text-white"
                        placeholder="Open"
                      />
                      <span className="text-xs sm:text-sm text-white/50">to</span>
                      <input
                        type="text"
                        value={hours.close}
                        onChange={(e) => setLocalSettings(prev => ({
                          ...prev,
                          businessHours: {
                            ...prev.businessHours,
                            [day]: {...hours, close: e.target.value}
                          }
                        }))}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-xs sm:text-sm w-20 sm:w-24 text-white"
                        placeholder="Close"
                      />
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="mt-6 glass-effect rounded-xl p-4 border border-cyan-400/30">
                <div className="flex items-start space-x-2">
                  <Brain className="w-4 h-4 text-cyan-400 mt-0.5" />
                  <p className="text-sm text-white/90">
                    <strong className="text-cyan-400">Neural Tip:</strong> Your AI receptionist operates 24/7 with quantum processing. Business hours train the neural network for contextually appropriate responses.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="glass-effect p-4 border border-white/20 rounded-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 mr-2" />
                      <span className="text-sm sm:text-base font-medium text-white">Neural Calendar Integration</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.integrations?.calendar || false}
                        onChange={(e) => setLocalSettings(prev => ({
                          ...prev,
                          integrations: {...(prev.integrations || {}), calendar: e.target.checked}
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                    </label>
                  </div>
                  <p className="text-xs sm:text-sm text-white/60">Neural-powered appointment booking directly to your calendar</p>
                </div>
                
                <div className="glass-effect p-4 border border-white/20 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Database className="h-5 w-5 text-cyan-400 mr-2" />
                      <span className="font-medium text-white">Neural CRM Integration</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.integrations?.crm || false}
                        onChange={(e) => setLocalSettings(prev => ({
                          ...prev,
                          integrations: {...(prev.integrations || {}), crm: e.target.checked}
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                    </label>
                  </div>
                  <p className="text-sm text-white/60">Intelligent call data synchronization with your CRM system</p>
                </div>
                
                <div className="glass-effect p-4 border border-white/20 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-cyan-400 mr-2" />
                      <span className="font-medium text-white">Neural Email Notifications</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localSettings.integrations?.email || false}
                        onChange={(e) => setLocalSettings(prev => ({
                          ...prev,
                          integrations: {...(prev.integrations || {}), email: e.target.checked}
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                    </label>
                  </div>
                  <p className="text-sm text-white/60">AI-powered email summaries of important call interactions</p>
                </div>
              </div>
              
              <div className="glass-effect rounded-xl p-4 border border-purple-400/30">
                <div className="flex items-start space-x-2">
                  <Cpu className="w-4 h-4 text-purple-400 mt-0.5" />
                  <p className="text-sm text-white/90">
                    <strong className="text-purple-400">Neural Expansion:</strong> Slack, Microsoft Teams, Salesforce, and quantum-enhanced integrations coming soon.
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
        
        {/* Save Button */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-end">
          {hasChanges() && (
            <button
              type="button"
              onClick={() => setLocalSettings(settings)}
              className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 glass-effect text-white/80 font-semibold rounded-xl hover:bg-white/20 transition-all flex items-center justify-center text-sm sm:text-base border border-white/20"
            >
              Reset Changes
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={!hasChanges()}
            className={`w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 font-semibold rounded-xl transition-all flex items-center justify-center text-sm sm:text-base ${
              hasChanges() && !saved
                ? 'accent-gradient text-white hover:shadow-lg hover:scale-105 glow-effect'
                : 'bg-white/20 text-white/50 cursor-not-allowed'
            }`}
          >
            <Save className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            {saved ? '✨ Neural Settings Saved!' : hasChanges() ? 'Save Neural Changes' : 'No Changes'}
          </button>
        </div>
        
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            className="fixed top-20 right-4 accent-gradient text-white px-6 py-3 rounded-xl shadow-2xl border border-cyan-400/30 glow-effect z-50"
          >
            <div className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span className="font-medium">Neural settings synchronized successfully!</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Settings;