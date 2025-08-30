import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Clock, TrendingUp, Zap, CheckCircle, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              AI Receptionist in{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                30 Seconds
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Never miss a call again. Set up your AI-powered phone answering service faster than making coffee.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="btn-primary inline-flex items-center">
                Start Free - No Card Required
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button className="px-6 py-3 bg-white text-primary font-semibold rounded-lg border-2 border-primary hover:bg-primary/5 transition-all duration-200">
                Watch 30s Demo
              </button>
            </div>
            
            <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span>First 25 minutes free</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full blur-xl opacity-60 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-200 rounded-full blur-xl opacity-60 animate-float" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Live Demo Preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">Live Dashboard Preview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">47</div>
                <div className="text-sm text-gray-600">Calls Today</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500">100%</div>
                <div className="text-sm text-gray-600">Answered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500">2:18</div>
                <div className="text-sm text-gray-600">Avg Duration</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500">96%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Latest Call</span>
                <span className="text-xs text-gray-500">2 minutes ago</span>
              </div>
              <p className="text-sm text-gray-600">
                "Customer inquired about business hours and pricing" - Handled successfully
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            3 Simple Steps to Your AI Receptionist
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Enter Business Name</h3>
              <p className="text-gray-600">Just type your company name. That's it.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Set Your Greeting</h3>
              <p className="text-gray-600">Choose how Rosie answers your calls.</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Your Number</h3>
              <p className="text-gray-600">Start receiving calls immediately.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why SimpleAI is Different
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card"
            >
              <Zap className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Instant Setup</h3>
              <p className="text-sm text-gray-600">Live in 30 seconds, not 30 minutes</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card"
            >
              <Clock className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2">24/7 Available</h3>
              <p className="text-sm text-gray-600">Never miss a call, even at 3 AM</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card"
            >
              <TrendingUp className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Pay Per Call</h3>
              <p className="text-sm text-gray-600">Only $0.10/call - no monthly fees</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card"
            >
              <Phone className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Natural Voice</h3>
              <p className="text-sm text-gray-600">Sounds like a real person</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Never Miss a Call?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join 1,000+ businesses already using SimpleAI
          </p>
          <Link to="/dashboard" className="btn-primary inline-flex items-center text-lg">
            Start Your Free 25 Minutes
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;