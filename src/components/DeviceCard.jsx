import React from 'react';
import { motion } from 'framer-motion';
import { Power, Zap } from 'lucide-react';

const DeviceCard = ({ device, onToggle }) => {
  const Icon = device.icon;

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 cursor-pointer"
      onClick={onToggle}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${device.status ? 'bg-primary/10' : 'bg-gray-100'}`}>
          <Icon className={`w-6 h-6 ${device.status ? 'text-primary' : 'text-gray-400'}`} />
        </div>
        
        <motion.div
          className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
            device.status ? 'bg-primary' : 'bg-gray-300'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
        >
          <motion.div
            className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md"
            animate={{ x: device.status ? 26 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </motion.div>
      </div>

      {/* Device Info */}
      <div className="mb-4">
        <h3 className="font-semibold text-textPrimary mb-1">{device.name}</h3>
        <p className="text-sm text-textSecondary">{device.room}</p>
        {device.temp && (
          <p className="text-sm font-medium text-primary mt-1">{device.temp}</p>
        )}
      </div>

      {/* Power Usage */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Zap className="w-4 h-4 text-textSecondary" />
          <span className="text-sm text-textSecondary">{device.power}</span>
        </div>
        
        <div className={`flex items-center space-x-1 ${device.status ? 'text-success' : 'text-gray-400'}`}>
          <div className={`w-2 h-2 rounded-full ${device.status ? 'bg-success animate-pulse' : 'bg-gray-400'}`} />
          <span className="text-xs font-medium">
            {device.status ? 'ON' : 'OFF'}
          </span>
        </div>
      </div>

      {/* Glow Effect */}
      {device.status && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-primary/5 -z-10"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}
    </motion.div>
  );
};

export default DeviceCard;