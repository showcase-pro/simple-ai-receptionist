import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Clock, TrendingUp, Zap, CheckCircle, ArrowRight, Sparkles, MessageSquare, Brain, Cpu, Network, CreditCard } from 'lucide-react';
import AIChat from '../components/AIChat';
import PaymentModal from '../components/PaymentModal';

const Landing = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Neural Network Background */}
      <div className="absolute inset-0">
        <div className="floating-element absolute top-20 left-10 w-48 h-48 accent-gradient opacity-10 rounded-full blur-3xl"></div>
        <div className="floating-element absolute top-40 right-20 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl" style={{ animationDelay: '2s' }}></div>
        <div className="floating-element absolute bottom-32 left-1/4 w-56 h-56 bg-purple-500/15 rounded-full blur-3xl" style={{ animationDelay: '4s' }}></div>
        <div className="floating-element absolute bottom-20 right-10 w-40 h-40 bg-pink-500/20 rounded-full blur-2xl" style={{ animationDelay: '1s' }}></div>
        <div className="floating-element absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-32 pb-20 sm:pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center px-6 py-3 glass-effect rounded-full text-white/90 text-sm mb-8 border border-white/20 glow-effect"
            >
              <Brain className="w-4 h-4 mr-2 text-cyan-400" />
              Neural AI - Live Demo Active
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse ml-2"></div>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-white leading-tight">
              <span className="gradient-text block mb-2">Neural AI</span>
              <span className="text-white/90">Receptionist</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              Experience the future of business communication with advanced{' '}
              <span className="gradient-text font-semibold">neural processing</span>
              {' '}that never sleeps, never misses a call, and handles every conversation with human-like intelligence.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
            >
              <Link 
                to="/onboarding" 
                className="btn-primary text-lg px-8 py-4 pulse-glow glow-effect group"
              >
                <Cpu className="mr-3 h-5 w-5 group-hover:animate-spin" />
                Activate Neural AI
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button 
                onClick={() => setIsChatOpen(true)}
                className="btn-secondary text-lg px-8 py-4 group"
              >
                <MessageSquare className="mr-3 h-5 w-5" />
                Test Neural Chat
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 mb-8"
            >
              <button
                onClick={() => setShowPaymentModal(true)}
                className="group text-cyan-400 hover:text-cyan-300 transition-all duration-300 text-lg font-medium flex items-center justify-center mx-auto hover:scale-105 relative"
              >
                <CreditCard className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                <span className="relative">
                  View Pricing Plans
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                </span>
                <Sparkles className="w-4 h-4 ml-2 group-hover:animate-spin" />
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/70"
            >
              <div className="flex items-center glass-effect px-4 py-2 rounded-full">
                <CheckCircle className="h-5 w-5 text-cyan-400 mr-2" />
                <span>No setup required</span>
              </div>
              <div className="flex items-center glass-effect px-4 py-2 rounded-full">
                <CheckCircle className="h-5 w-5 text-cyan-400 mr-2" />
                <span>$0.10 per call</span>
              </div>
              <div className="flex items-center glass-effect px-4 py-2 rounded-full">
                <CheckCircle className="h-5 w-5 text-cyan-400 mr-2" />
                <span>24/7 neural processing</span>
              </div>
            </motion.div>

            {/* Neural Network Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-16 relative"
            >
              <div className="glass-card rounded-3xl p-8 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-2xl flex items-center justify-center glow-effect">
                      <Network className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Neural Processing</h3>
                    <p className="text-white/70">Advanced AI that understands context and intent</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-2xl flex items-center justify-center glow-effect">
                      <Brain className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Learning Engine</h3>
                    <p className="text-white/70">Continuously improves from every interaction</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-2xl flex items-center justify-center glow-effect">
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Quantum Speed</h3>
                    <p className="text-white/70">Instant responses with neural acceleration</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Live Neural Dashboard Preview */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="modern-card text-center"
          >
            <div className="inline-flex items-center px-4 py-2 glass-effect rounded-full text-white/90 text-sm mb-6">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse mr-2"></div>
              Live Neural Dashboard
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 gradient-text">Real-Time Intelligence</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">98.7%</div>
                <div className="text-white/70">Neural Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">0.3s</div>
                <div className="text-white/70">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">24/7</div>
                <div className="text-white/70">Availability</div>
              </div>
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">∞</div>
                <div className="text-white/70">Learning Capacity</div>
              </div>
            </div>
            
            <div className="glass-effect rounded-2xl p-6 text-left">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white/70">Latest Neural Activity</span>
                <span className="text-xs text-cyan-400">Live feed</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/90">Customer inquiry processed</span>
                  <span className="text-xs text-white/50">0.2s ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/90">Appointment scheduled via neural analysis</span>
                  <span className="text-xs text-white/50">1.3s ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/90">Intent classified with 99.1% confidence</span>
                  <span className="text-xs text-white/50">2.1s ago</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Neural Capabilities */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">
              Neural Capabilities
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Powered by advanced neural networks, our AI doesn't just answer calls—it thinks, learns, and adapts.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="modern-card group cursor-pointer"
            >
              <Zap className="h-12 w-12 text-cyan-400 mb-6 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold mb-4 text-white">Instant Neural Setup</h3>
              <p className="text-white/70">Deploy in seconds, not hours. Our neural network activates instantly.</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="modern-card group cursor-pointer"
            >
              <Clock className="h-12 w-12 text-cyan-400 mb-6 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold mb-4 text-white">Quantum Processing</h3>
              <p className="text-white/70">Never miss a call with our 24/7 quantum-enhanced neural processing.</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="modern-card group cursor-pointer"
            >
              <TrendingUp className="h-12 w-12 text-cyan-400 mb-6 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold mb-4 text-white">Smart Pricing</h3>
              <p className="text-white/70">Pay only for neural processing used. $0.10/call, no hidden fees.</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="modern-card group cursor-pointer"
            >
              <Phone className="h-12 w-12 text-cyan-400 mb-6 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold mb-4 text-white">Human-like Voice</h3>
              <p className="text-white/70">Advanced neural voice synthesis that's indistinguishable from human speech.</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="modern-card group cursor-pointer"
            >
              <Brain className="h-12 w-12 text-cyan-400 mb-6 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold mb-4 text-white">Context Awareness</h3>
              <p className="text-white/70">Understands complex conversations with multi-layered neural analysis.</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="modern-card group cursor-pointer"
            >
              <Network className="h-12 w-12 text-cyan-400 mb-6 group-hover:animate-pulse" />
              <h3 className="text-xl font-semibold mb-4 text-white">Neural Integration</h3>
              <p className="text-white/70">Seamlessly connects with your existing systems via neural pathways.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-8 gradient-text">
              Ready to Activate Neural AI?
            </h2>
            <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto">
              Join the neural revolution. Thousands of businesses already trust NeuralCall for their communication needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                to="/onboarding" 
                className="btn-primary text-lg px-10 py-4 pulse-glow glow-effect group"
              >
                <Cpu className="mr-3 h-5 w-5" />
                Start Neural Setup
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
              <button 
                onClick={() => setIsChatOpen(true)}
                className="btn-secondary text-lg px-10 py-4"
              >
                <Brain className="mr-3 h-5 w-5" />
                Experience Neural Chat
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Chat Modal */}
      <AIChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
      
      {/* Payment Modal */}
      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
      />
    </div>
  );
};

export default Landing;