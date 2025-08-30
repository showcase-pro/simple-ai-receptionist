import { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Mic, Phone, X, Sparkles } from 'lucide-react';
import { SettingsContext } from '../context/SettingsContext';

const AIChat = ({ isOpen, onClose }) => {
  const { settings } = useContext(SettingsContext);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentScenario, setCurrentScenario] = useState(0);
  const messagesEndRef = useRef(null);
  const modalRef = useRef(null);

  const scenarios = [
    {
      trigger: ['hello', 'hi', 'hey'],
      response: "Hello! Welcome to NeuralCall. I'm your advanced AI receptionist. How may I assist you today?",
      followUp: "I can help you with appointments, pricing information, or connect you with the right department using neural processing."
    },
    {
      trigger: ['hours', 'open', 'time', 'when'],
      response: "We're operational 24/7 with our Neural AI system. Our human team is available Monday through Friday, 9 AM to 5 PM, and Saturday 10 AM to 2 PM.",
      followUp: "Would you like me to schedule an appointment for you during our human-staffed hours?"
    },
    {
      trigger: ['price', 'cost', 'pricing', 'expensive', 'fee'],
      response: "Our Neural AI services start at $0.10 per call with no monthly fees! Let me connect you with our pricing specialist for detailed information.",
      followUp: "Would you prefer a callback or should I transfer you directly to our sales team?"
    },
    {
      trigger: ['appointment', 'schedule', 'book', 'meeting'],
      response: "I can instantly schedule appointments using my neural calendar integration! I have availability tomorrow at 2 PM or Thursday at 10 AM.",
      followUp: "Which time works better for you? I'll also need your name and phone number for confirmation."
    },
    {
      trigger: ['help', 'support', 'problem', 'issue'],
      response: "I'm here to help with my advanced neural processing! Can you tell me more about what you need assistance with?",
      followUp: "I can direct you to the right specialist or resolve common issues immediately with my AI capabilities."
    },
    {
      trigger: ['location', 'address', 'where', 'directions'],
      response: "We're located at 123 Neural Drive, Suite 100, Tech District. Free parking is available in our smart building.",
      followUp: "Would you like me to send you directions via text message or connect you to our navigation system?"
    }
  ];

  const quickButtons = [
    "What are your business hours?",
    "I need to schedule an appointment", 
    "What are your Neural AI prices?",
    "Where are you located?",
    "I need technical support"
  ];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting using actual settings
      setTimeout(() => {
        const dynamicGreeting = settings.greeting || "Hello! I'm your Neural AI assistant demo. Try asking me about our services, scheduling, or anything else!";
        addMessage(dynamicGreeting, 'ai');
      }, 500);
    }
  }, [isOpen, messages.length, settings.greeting]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addMessage = (text, sender) => {
    const newMessage = {
      id: Date.now(),
      text,
      sender,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const simulateTyping = (duration = 1500) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, duration);
  };

  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Check for business hours inquiry
    if (['hours', 'open', 'time', 'when'].some(trigger => message.includes(trigger))) {
      const hoursText = Object.entries(settings.businessHours)
        .filter(([day, hours]) => hours.open && hours.close)
        .map(([day, hours]) => `${day.charAt(0).toUpperCase() + day.slice(1)}: ${hours.open} - ${hours.close}`)
        .join(', ');
      
      return {
        response: `${settings.businessName || 'We'} ${hoursText ? `operate with these hours: ${hoursText}` : 'are available 24/7'}. Our Neural AI system is always active for your convenience.`,
        followUp: "Would you like me to schedule an appointment during our business hours?"
      };
    }

    // Find matching scenario
    const matchedScenario = scenarios.find(scenario =>
      scenario.trigger.some(trigger => message.includes(trigger))
    );

    if (matchedScenario) {
      let response = matchedScenario.response;
      
      // Personalize responses with business name
      if (settings.businessName && !response.includes(settings.businessName)) {
        response = response.replace('NeuralCall', settings.businessName);
      }
      
      return {
        response: response,
        followUp: matchedScenario.followUp
      };
    }

    // Default responses for unmatched queries
    const defaultResponses = [
      `Thank you for contacting ${settings.businessName || 'us'}! Let me connect you with someone who can help you with that specific inquiry.`,
      "I understand what you're looking for. My neural processing suggests the right person will get back to you within the hour.",
      "Thank you for that information. I'm processing your request with advanced AI and will have an answer for you shortly.",
      `I appreciate you calling ${settings.businessName || 'us'}! Let me analyze your needs and connect you with the right department using my neural network.`
    ];

    return {
      response: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
      followUp: "Is there anything else I can help you with today using my AI capabilities?"
    };
  };

  const handleSendMessage = async (message = inputValue) => {
    if (!message.trim()) return;

    // Add user message
    addMessage(message, 'user');
    setInputValue('');

    // Simulate AI typing
    simulateTyping();

    // Get AI response
    const aiResponse = getAIResponse(message);

    // Add AI response after delay
    setTimeout(() => {
      addMessage(aiResponse.response, 'ai');
      
      // Add follow-up after another delay
      if (aiResponse.followUp) {
        setTimeout(() => {
          addMessage(aiResponse.followUp, 'ai');
        }, 2000);
      }
    }, 1500);
  };

  const handleQuickButton = (message) => {
    handleSendMessage(message);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Don't close modal when clicking inside
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        ref={modalRef}
        initial={{ y: 100, opacity: 0, scale: 0.95 }}
        animate={{ 
          y: 0, 
          opacity: 1, 
          scale: 1
        }}
        exit={{ y: 100, opacity: 0, scale: 0.95 }}
        onClick={handleModalClick}
        className="modern-card w-full sm:max-w-2xl sm:h-[600px] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="accent-gradient p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative p-2 bg-white/20 rounded-xl">
                <Phone className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50"></div>
              </div>
              <div>
                <h3 className="text-base font-semibold">Neural AI Assistant</h3>
                <p className="text-xs opacity-90">Real-time conversation demo</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors relative z-20 cursor-pointer"
              title="Close chat"
              type="button"
            >
              <X className="w-4 h-4 pointer-events-none" />
            </button>
          </div>
        </div>

        {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-transparent to-black/5">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] sm:max-w-[70%] rounded-2xl p-3 ${
                    message.sender === 'user'
                      ? 'accent-gradient text-white shadow-lg'
                      : 'glass-effect text-white border border-white/20'
                  }`}>
                    <p className="text-sm">{message.text}</p>
                    <p className={`text-xs mt-1 opacity-60 ${
                      message.sender === 'user' ? 'text-white/70' : 'text-white/50'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex justify-start"
                >
                  <div className="glass-effect text-white border border-white/20 rounded-2xl p-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-xs text-white/70">Neural AI is processing...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>

        {/* Quick Actions */}
        {messages.length <= 2 && (
          <div className="p-4 border-t border-white/10">
            <p className="text-sm text-white/70 mb-3">Try these neural commands:</p>
            <div className="flex flex-wrap gap-2">
              {quickButtons.map((button, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickButton(button)}
                  className="px-3 py-2 glass-effect text-white/90 rounded-xl text-sm hover:bg-white/20 transition-all duration-300 hover:scale-105"
                >
                  {button}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Message Neural AI..."
                  className="w-full px-4 py-3 pr-12 modern-input rounded-2xl text-white placeholder:text-white/40"
                  autoFocus
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-cyan-400 transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isTyping}
                className="p-3 accent-gradient text-white rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-105 transition-all duration-300 glow-effect"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
      </motion.div>
    </motion.div>
  );
};

export default AIChat;