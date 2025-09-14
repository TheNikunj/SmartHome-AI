import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Grid3X3, Mic, Settings, Zap } from 'lucide-react';

const Navigation = () => {
  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/rooms', icon: Grid3X3, label: 'Rooms' },
    { path: '/history', icon: Mic, label: 'History' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-textPrimary">SmartHome AI</h1>
              <p className="text-xs text-textSecondary">Voice Assistant</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-1 bg-white/50 backdrop-blur-sm rounded-2xl p-1">
            {navItems.map(({ path, icon: Icon, label }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-lg'
                      : 'text-textSecondary hover:text-primary hover:bg-primary/5'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:block">{label}</span>
              </NavLink>
            ))}
          </div>

          {/* Status Indicator */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-textSecondary hidden md:block">Online</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;