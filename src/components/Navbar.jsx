import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, BarChart3, Settings, Home, Sparkles, Zap, Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="modern-nav sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group">
              <div className="relative p-2 sm:p-3 accent-gradient rounded-2xl glow-effect">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50"></div>
              </div>
              <span className="font-bold text-lg sm:text-xl gradient-text">
                NeuralCall
              </span>
              <div className="hidden sm:block px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs rounded-full font-semibold shadow-lg">
                LIVE
              </div>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-2">
            <Link
              to="/"
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                isActive('/') 
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-md border border-white/30' 
                  : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <Home className="h-4 w-4 inline mr-2" />
              Home
            </Link>
            
            <Link
              to="/onboarding"
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                isActive('/onboarding') 
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-md border border-white/30' 
                  : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <Zap className="h-4 w-4 inline mr-2" />
              Neural Setup
            </Link>
            
            <Link
              to="/dashboard"
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 relative ${
                isActive('/dashboard') 
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-md border border-white/30' 
                  : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <BarChart3 className="h-4 w-4 inline mr-2" />
              Command Center
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full animate-pulse shadow-lg shadow-red-400/50"></div>
            </Link>
            
            <Link
              to="/settings"
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                isActive('/settings') 
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-md border border-white/30' 
                  : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <Settings className="h-4 w-4 inline mr-2" />
              Neural Config
            </Link>
          </div>
          
          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="hidden lg:flex items-center space-x-2 px-4 py-2 glass-effect rounded-full">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50"></div>
              <span className="text-sm font-medium text-white">Neural AI Active</span>
            </div>
            
            <Link
              to="/onboarding"
              className="btn-primary text-sm relative overflow-hidden group px-6 py-3 glow-effect"
            >
              <Sparkles className="h-4 w-4 inline mr-2 group-hover:animate-spin" />
              Start Free Trial
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-2xl transition-all"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/20 shadow-2xl z-50">
            <div className="px-4 py-6 space-y-3">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 ${
                  isActive('/') 
                    ? 'bg-white/20 text-white shadow-lg border border-white/30' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <Home className="h-5 w-5 mr-3" />
                Home
              </Link>
              
              <Link
                to="/onboarding"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 ${
                  isActive('/onboarding') 
                    ? 'bg-white/20 text-white shadow-lg border border-white/30' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <Zap className="h-5 w-5 mr-3" />
                Neural Setup
              </Link>
              
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 relative ${
                  isActive('/dashboard') 
                    ? 'bg-white/20 text-white shadow-lg border border-white/30' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <BarChart3 className="h-5 w-5 mr-3" />
                Command Center
                <div className="absolute top-2 left-8 w-2 h-2 bg-red-400 rounded-full animate-pulse shadow-lg shadow-red-400/50"></div>
              </Link>
              
              <Link
                to="/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 ${
                  isActive('/settings') 
                    ? 'bg-white/20 text-white shadow-lg border border-white/30' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <Settings className="h-5 w-5 mr-3" />
                Neural Config
              </Link>
              
              <div className="pt-4 border-t border-white/20">
                <Link
                  to="/onboarding"
                  className="w-full btn-primary text-base py-3 glow-effect"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Sparkles className="h-5 w-5 mr-2" />
                  Activate Neural AI
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;