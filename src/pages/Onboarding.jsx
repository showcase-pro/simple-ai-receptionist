import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight, ArrowLeft, Sparkles, Phone, MessageSquare, Settings, Trophy, Mic, Play, Copy, Check, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PaymentModal from '../components/PaymentModal';

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [businessName, setBusinessName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isCompleting, setIsCompleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const navigate = useNavigate();

  const steps = [
    {
      id: 'business',
      title: 'What\'s your business name?',
      subtitle: 'We\'ll use this to personalize your AI receptionist',
      icon: Settings,
      color: 'from-blue-500 to-purple-500'
    },
    {
      id: 'greeting',
      title: 'Customize your greeting',
      subtitle: 'This is what callers will hear first',
      icon: MessageSquare,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'phone',
      title: 'Your AI is ready!',
      subtitle: 'Here\'s your dedicated phone number',
      icon: Trophy,
      color: 'from-green-500 to-blue-500'
    }
  ];

  const businessExamples = [
    'Acme Corporation', 'Sunshine Dental', 'Tech Solutions Inc', 
    'Blue Sky Consulting', 'Green Valley Spa'
  ];

  // Auto-generate greeting when business name changes
  useEffect(() => {
    if (businessName.trim()) {
      const randomGreetings = [
        `Thank you for calling ${businessName}. How may I assist you today?`,
        `Hello and welcome to ${businessName}! How can I help you?`,
        `Hi there! You've reached ${businessName}. What can I do for you?`,
        `Good day! This is ${businessName}. How may I be of service?`
      ];
      
      setTimeout(() => {
        setGreeting(randomGreetings[Math.floor(Math.random() * randomGreetings.length)]);
      }, 500);
    }
  }, [businessName]);

  // Generate phone number when reaching step 2
  useEffect(() => {
    if (currentStep === 2) {
      const areaCode = Math.floor(Math.random() * 800) + 200;
      const exchange = Math.floor(Math.random() * 800) + 200;
      const number = Math.floor(Math.random() * 9000) + 1000;
      setPhoneNumber(`+1 (${areaCode}) ${exchange}-${number}`);
    }
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Show payment modal instead of completing immediately
      setShowPaymentModal(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return businessName.trim().length >= 2;
      case 1: return greeting.trim().length >= 10;
      case 2: return true;
      default: return false;
    }
  };

  const handleBusinessExample = (example) => {
    setBusinessName(example);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const playGreeting = () => {
    // Fake audio playback simulation
    const utterance = new SpeechSynthesisUtterance(greeting);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
  };

  if (isCompleting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            🎉 Congratulations!
          </h2>
          <p className="text-white/80 text-xl">
            Your AI receptionist is now live and ready to take calls!
          </p>
          <div className="mt-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
            <p className="text-white/60 mt-2">Redirecting to dashboard...</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl sm:text-2xl font-bold text-white">Quick Setup</h1>
            <span className="text-white/60 text-sm sm:text-base">Step {currentStep + 1} of {steps.length}</span>
          </div>
          
          <div className="flex items-center justify-center space-x-2 sm:space-x-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              
              return (
                <div key={step.id} className="flex items-center">
                  <motion.div
                    animate={{
                      scale: isActive ? 1.1 : 1,
                      backgroundColor: isCompleted ? '#10B981' : isActive ? '#8B5CF6' : 'rgba(255,255,255,0.1)'
                    }}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 border-white/20"
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    ) : (
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isActive ? 'text-white' : 'text-white/40'}`} />
                    )}
                  </motion.div>
                  
                  {index < steps.length - 1 && (
                    <div className={`w-8 sm:w-16 h-1 mx-2 sm:mx-4 rounded-full transition-colors ${
                      isCompleted ? 'bg-green-500' : 'bg-white/10'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8"
          >
            <div className="text-center mb-6 sm:mb-8">
              <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 bg-gradient-to-r ${steps[currentStep].color} rounded-full flex items-center justify-center`}>
                {React.createElement(steps[currentStep].icon, { className: "w-6 h-6 sm:w-8 sm:h-8 text-white" })}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {steps[currentStep].title}
              </h2>
              <p className="text-white/70 text-sm sm:text-base px-4">
                {steps[currentStep].subtitle}
              </p>
            </div>

            {/* Step 0: Business Name */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter your business name"
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-lg sm:text-xl text-center bg-white/50 border-2 border-white/20 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/70 transition-all"
                    autoFocus
                  />
                </div>
                
                <div>
                  <p className="text-sm text-white/70 mb-3">Or try one of these examples:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {businessExamples.map((example) => (
                      <button
                        key={example}
                        onClick={() => handleBusinessExample(example)}
                        className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white/80 hover:text-white rounded-lg transition-all text-sm border border-white/20"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Greeting */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="relative">
                  <textarea
                    value={greeting}
                    onChange={(e) => setGreeting(e.target.value)}
                    placeholder="How would you like your AI to greet callers?"
                    rows={4}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-base sm:text-lg bg-white/50 border-2 border-white/20 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/70 transition-all resize-none"
                  />
                  
                  {greeting && (
                    <button
                      onClick={playGreeting}
                      className="absolute bottom-4 right-4 p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                      title="Test voice"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <div className="bg-cyan-400/10 border border-cyan-400/30 rounded-lg p-4">
                  <div className="flex items-start">
                    <Mic className="w-5 h-5 text-cyan-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-white">Voice Preview</p>
                      <p className="text-sm text-white/70">Click the play button to hear how your greeting sounds</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Phone Number */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <Phone className="w-10 h-10 sm:w-12 sm:h-12 text-white animate-bounce" />
                  </div>
                  
                  <div className="glass-effect border border-cyan-400/30 rounded-xl p-6 mb-6">
                    <p className="text-sm text-cyan-400 mb-2">Your AI Phone Number</p>
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-xl sm:text-2xl lg:text-3xl font-mono font-bold gradient-text">
                        {phoneNumber}
                      </span>
                      <button
                        onClick={handleCopyPhone}
                        className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                        title="Copy number"
                      >
                        {copied ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <Copy className="w-5 h-5 text-white/70" />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="glass-effect border border-white/20 rounded-lg p-4">
                      <div className="font-semibold text-white">Business Name</div>
                      <div className="text-white/70">{businessName}</div>
                    </div>
                    <div className="glass-effect border border-white/20 rounded-lg p-4">
                      <div className="font-semibold text-white">Setup Time</div>
                      <div className="text-cyan-400">⚡ 23 seconds</div>
                    </div>
                    <div className="glass-effect border border-white/20 rounded-lg p-4">
                      <div className="font-semibold text-white">Status</div>
                      <div className="text-green-400">🟢 Live & Ready</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-0">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`px-4 sm:px-6 py-3 rounded-xl font-semibold transition-all order-2 sm:order-1 ${
              currentStep === 0
                ? 'bg-white/10 text-white/40 cursor-not-allowed'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <ArrowLeft className="w-4 h-4 inline mr-2" />
            Back
          </button>
          
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all flex items-center justify-center order-1 sm:order-2 ${
              canProceed()
                ? 'accent-gradient text-white hover:shadow-lg hover:scale-105 glow-effect'
                : 'bg-white/20 text-white/50 cursor-not-allowed'
            }`}
          >
            {currentStep === steps.length - 1 ? (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Start Using AI
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Payment Modal */}
      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => {
          setShowPaymentModal(false);
          setIsCompleting(true);
          setTimeout(() => {
            navigate('/dashboard');
          }, 2000);
        }}
      />
    </div>
  );
};

export default Onboarding;