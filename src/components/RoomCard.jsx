import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Thermometer, Power } from 'lucide-react';

const RoomCard = ({ room }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = room.icon;
  
  const activePercentage = (room.activeDevices / room.devices) * 100;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 overflow-hidden"
    >
      {/* Main Card Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-textPrimary">{room.name}</h3>
              <p className="text-sm text-textSecondary">{room.devices} devices</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Thermometer className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">{room.temperature}</span>
          </div>
        </div>

        {/* Device Status Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-textSecondary">Active Devices</span>
            <span className="text-sm font-medium text-textPrimary">
              {room.activeDevices}/{room.devices}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${activePercentage}%` }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>
        </div>

        {/* Toggle Expand Button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center py-3 text-sm font-medium text-primary hover:bg-primary/5 rounded-xl transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Devices
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4 ml-1" />
          </motion.div>
        </motion.button>
      </div>

      {/* Expandable Device List */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-white/20 bg-white/40"
          >
            <div className="p-6 space-y-3">
              {room.devices_list.map((device, index) => (
                <motion.div
                  key={device}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between py-2 px-3 bg-white/50 rounded-lg"
                >
                  <span className="text-sm font-medium text-textPrimary">{device}</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      index < room.activeDevices ? 'bg-success animate-pulse' : 'bg-gray-400'
                    }`} />
                    <span className="text-xs text-textSecondary">
                      {index < room.activeDevices ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RoomCard;