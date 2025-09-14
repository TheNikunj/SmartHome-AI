import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Home, Wifi, Battery } from 'lucide-react';

const QuickStats = ({ devices }) => {
  const activeDevices = devices.filter(device => device.status).length;
  const totalDevices = devices.length;
  const totalPower = devices
    .filter(device => device.status)
    .reduce((sum, device) => sum + parseInt(device.power), 0);

  const stats = [
    { 
      icon: Home, 
      label: 'Active Devices', 
      value: `${activeDevices}/${totalDevices}`, 
      color: 'text-primary',
      bgColor: 'bg-primary/10' 
    },
    { 
      icon: Zap, 
      label: 'Power Usage', 
      value: `${totalPower}W`, 
      color: 'text-secondary',
      bgColor: 'bg-secondary/10' 
    },
    { 
      icon: Wifi, 
      label: 'Connection', 
      value: 'Strong', 
      color: 'text-success',
      bgColor: 'bg-success/10' 
    },
    { 
      icon: Battery, 
      label: 'System Health', 
      value: '98%', 
      color: 'text-success',
      bgColor: 'bg-success/10' 
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <motion.div
                animate={{ rotate: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
              >
                <div className={`w-2 h-2 rounded-full ${stat.color.replace('text-', 'bg-')} animate-pulse`} />
              </motion.div>
            </div>
            <div>
              <p className="text-2xl font-bold text-textPrimary mb-1">{stat.value}</p>
              <p className="text-sm text-textSecondary">{stat.label}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default QuickStats;