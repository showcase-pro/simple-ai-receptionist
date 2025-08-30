import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Check, Sparkles, Zap, Rocket, Shield, ChevronRight, Lock } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, selectedPlan: initialPlan }) => {
  const [step, setStep] = useState('plan'); // plan, payment, processing, success
  const [selectedPlan, setSelectedPlan] = useState(initialPlan || null);
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: '',
    email: ''
  });
  const [errors, setErrors] = useState({});

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 99,
      icon: <Zap className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-600',
      features: [
        '100 calls/month',
        'Basic AI responses',
        'Business hours support',
        'Email notifications',
        'Basic analytics'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 199,
      icon: <Sparkles className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-600',
      features: [
        '500 calls/month',
        'Advanced AI with context',
        '24/7 support',
        'CRM integration',
        'Advanced analytics',
        'Custom voice training'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 499,
      icon: <Rocket className="w-6 h-6" />,
      color: 'from-orange-500 to-red-600',
      features: [
        'Unlimited calls',
        'Neural AI with learning',
        'Priority 24/7 support',
        'All integrations',
        'Real-time analytics',
        'Custom AI personality',
        'Multiple phone numbers',
        'API access'
      ],
      popular: false
    }
  ];

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setStep('payment');
  };

  const validatePayment = () => {
    const newErrors = {};
    
    if (!paymentDetails.cardNumber || paymentDetails.cardNumber.length < 16) {
      newErrors.cardNumber = 'Please enter a valid card number';
    }
    if (!paymentDetails.expiry || !paymentDetails.expiry.match(/^\d{2}\/\d{2}$/)) {
      newErrors.expiry = 'Please enter MM/YY';
    }
    if (!paymentDetails.cvv || paymentDetails.cvv.length < 3) {
      newErrors.cvv = 'Please enter CVV';
    }
    if (!paymentDetails.name) {
      newErrors.name = 'Please enter cardholder name';
    }
    if (!paymentDetails.email || !paymentDetails.email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = () => {
    if (!validatePayment()) return;
    
    setStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onClose();
        setStep('plan');
        setPaymentDetails({
          cardNumber: '',
          expiry: '',
          cvv: '',
          name: '',
          email: ''
        });
      }, 3000);
    }, 2500);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto modern-card rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {step === 'plan' && 'Choose Your Neural AI Plan'}
                  {step === 'payment' && 'Complete Your Purchase'}
                  {step === 'processing' && 'Processing Payment'}
                  {step === 'success' && 'Welcome to NeuralCall!'}
                </h2>
                <p className="text-sm text-white/70 mt-1">
                  {step === 'plan' && 'Select the perfect plan for your business needs'}
                  {step === 'payment' && 'Secure payment powered by quantum encryption'}
                  {step === 'processing' && 'Please wait while we process your payment'}
                  {step === 'success' && 'Your Neural AI receptionist is ready!'}
                </p>
              </div>
              {step !== 'processing' && (
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors relative z-20 cursor-pointer"
                  type="button"
                >
                  <X className="w-5 h-5 text-white/70 hover:text-white pointer-events-none" />
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Plan Selection */}
            {step === 'plan' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <motion.div
                    key={plan.id}
                    whileHover={{ scale: 1.02 }}
                    className={`relative glass-effect rounded-xl p-6 border ${
                      plan.popular ? 'border-cyan-400/50' : 'border-white/20'
                    } cursor-pointer hover:border-cyan-400/50 transition-all flex flex-col`}
                    onClick={() => handlePlanSelect(plan)}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs rounded-full font-semibold">
                          MOST POPULAR
                        </span>
                      </div>
                    )}
                    
                    <div className={`w-12 h-12 bg-gradient-to-r ${plan.color} rounded-xl flex items-center justify-center text-white mb-4`}>
                      {plan.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-white">${plan.price}</span>
                      <span className="text-white/70">/month</span>
                    </div>
                    
                    <ul className="space-y-3 mb-6 flex-grow">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-white/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      plan.popular 
                        ? 'accent-gradient text-white hover:shadow-lg' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}>
                      Select Plan
                      <ChevronRight className="w-4 h-4 inline ml-2" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Payment Form */}
            {step === 'payment' && selectedPlan && (
              <div className="max-w-2xl mx-auto">
                <div className="glass-effect rounded-xl p-6 mb-6 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{selectedPlan.name} Plan</h3>
                      <p className="text-sm text-white/70">Billed monthly</p>
                    </div>
                    <div className="text-2xl font-bold text-white">${selectedPlan.price}/mo</div>
                  </div>
                  <button
                    onClick={() => setStep('plan')}
                    className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Change plan
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        maxLength="19"
                        value={paymentDetails.cardNumber}
                        onChange={(e) => setPaymentDetails({
                          ...paymentDetails,
                          cardNumber: formatCardNumber(e.target.value)
                        })}
                        placeholder="1234 5678 9012 3456"
                        className={`w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40 pr-12 ${
                          errors.cardNumber ? 'border-red-500' : ''
                        }`}
                      />
                      <CreditCard className="absolute right-3 top-3.5 w-5 h-5 text-white/40" />
                    </div>
                    {errors.cardNumber && (
                      <p className="text-red-400 text-sm mt-1">{errors.cardNumber}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        maxLength="5"
                        value={paymentDetails.expiry}
                        onChange={(e) => setPaymentDetails({
                          ...paymentDetails,
                          expiry: formatExpiry(e.target.value)
                        })}
                        placeholder="MM/YY"
                        className={`w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40 ${
                          errors.expiry ? 'border-red-500' : ''
                        }`}
                      />
                      {errors.expiry && (
                        <p className="text-red-400 text-sm mt-1">{errors.expiry}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        maxLength="4"
                        value={paymentDetails.cvv}
                        onChange={(e) => setPaymentDetails({
                          ...paymentDetails,
                          cvv: e.target.value.replace(/\D/g, '')
                        })}
                        placeholder="123"
                        className={`w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40 ${
                          errors.cvv ? 'border-red-500' : ''
                        }`}
                      />
                      {errors.cvv && (
                        <p className="text-red-400 text-sm mt-1">{errors.cvv}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-2">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      value={paymentDetails.name}
                      onChange={(e) => setPaymentDetails({
                        ...paymentDetails,
                        name: e.target.value
                      })}
                      placeholder="John Smith"
                      className={`w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40 ${
                        errors.name ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={paymentDetails.email}
                      onChange={(e) => setPaymentDetails({
                        ...paymentDetails,
                        email: e.target.value
                      })}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 modern-input rounded-xl text-white placeholder:text-white/40 ${
                        errors.email ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div className="glass-effect rounded-xl p-4 border border-cyan-400/30">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-5 h-5 text-cyan-400" />
                      <p className="text-sm text-white/90">
                        Your payment is secured with quantum encryption. This is a demo - no real charges will be made.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handlePayment}
                    className="w-full py-3 accent-gradient text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2 glow-effect"
                  >
                    <Lock className="w-5 h-5" />
                    <span>Complete Purchase - ${selectedPlan.price}/mo</span>
                  </button>
                </div>
              </div>
            )}

            {/* Processing */}
            {step === 'processing' && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 accent-gradient rounded-full flex items-center justify-center animate-pulse">
                  <CreditCard className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Processing Payment...</h3>
                <p className="text-white/70">Securing your Neural AI receptionist</p>
                <div className="mt-8 flex justify-center space-x-2">
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {/* Success */}
            {step === 'success' && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center"
                >
                  <Check className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Payment Successful!</h3>
                <p className="text-white/70 mb-6">
                  Your Neural AI receptionist is being configured and will be ready in moments.
                </p>
                <div className="glass-effect rounded-xl p-6 max-w-md mx-auto border border-green-400/30">
                  <h4 className="font-semibold text-white mb-3">Next Steps:</h4>
                  <ul className="text-left space-y-2 text-white/80">
                    <li className="flex items-start space-x-2">
                      <span className="text-green-400">✓</span>
                      <span>Check your email for setup instructions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-400">✓</span>
                      <span>Configure your AI personality in Settings</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-green-400">✓</span>
                      <span>Test your AI with the Test Call feature</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal;