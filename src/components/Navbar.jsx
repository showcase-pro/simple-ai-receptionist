import { Link, useLocation } from 'react-router-dom';
import { Phone, LayoutDashboard, Settings, Home } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Phone className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                SimpleAI
              </span>
            </Link>
            
            <div className="ml-10 flex items-center space-x-4">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/') 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                <Home className="h-4 w-4 inline mr-2" />
                Home
              </Link>
              
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/dashboard') 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                <LayoutDashboard className="h-4 w-4 inline mr-2" />
                Dashboard
              </Link>
              
              <Link
                to="/settings"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/settings') 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                <Settings className="h-4 w-4 inline mr-2" />
                Settings
              </Link>
            </div>
          </div>
          
          <div className="flex items-center">
            <button className="btn-primary text-sm">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;