import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, XCircle, Mic, Volume2, Filter } from 'lucide-react';

const VoiceHistory = () => {
  const [filter, setFilter] = useState('all');
  
  const [commands] = useState([
    { 
      id: 1, 
      command: 'Turn on living room lights', 
      timestamp: '2 minutes ago', 
      status: 'success',
      device: 'Living Room Lights',
      response: 'Living room lights turned on successfully'
    },
    { 
      id: 2, 
      command: 'Set temperature to 22 degrees', 
      timestamp: '5 minutes ago', 
      status: 'success',
      device: 'Smart Thermostat',
      response: 'Temperature set to 22°C'
    },
    { 
      id: 3, 
      command: 'Play music in bedroom', 
      timestamp: '12 minutes ago', 
      status: 'failed',
      device: 'Bedroom Speaker',
      response: 'Device not found or offline'
    },
    { 
      id: 4, 
      command: 'Turn off all lights', 
      timestamp: '1 hour ago', 
      status: 'success',
      device: 'Multiple Devices',
      response: 'All lights turned off'
    },
    { 
      id: 5, 
      command: 'Open garage door', 
      timestamp: '2 hours ago', 
      status: 'success',
      device: 'Garage Door',
      response: 'Garage door opened'
    },
    { 
      id: 6, 
      command: 'Start coffee maker', 
      timestamp: '3 hours ago', 
      status: 'failed',
      device: 'Kitchen Coffee Maker',
      response: 'Connection timeout'
    },
  ]);

  const filteredCommands = commands.filter(cmd => {
    if (filter === 'all') return true;
    return cmd.status === filter;
  });

  const getStatusIcon = (status) => {
    return status === 'success' ? 
      <CheckCircle className="w-5 h-5 text-success" /> : 
      <XCircle className="w-5 h-5 text-error" />;
  };

  const getStatusColor = (status) => {
    return status === 'success' ? 'border-success/20 bg-success/5' : 'border-error/20 bg-error/5';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold text-textPrimary mb-2"
        >
          Voice Command History 🎤
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-textSecondary"
        >
          Track all your voice interactions and their execution status
        </motion.p>
      </div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-textPrimary">{commands.length}</p>
              <p className="text-sm text-textSecondary">Total Commands</p>
            </div>
            <Mic className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-success">
                {commands.filter(cmd => cmd.status === 'success').length}
              </p>
              <p className="text-sm text-textSecondary">Successful</p>
            </div>
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-error">
                {commands.filter(cmd => cmd.status === 'failed').length}
              </p>
              <p className="text-sm text-textSecondary">Failed</p>
            </div>
            <XCircle className="w-8 h-8 text-error" />
          </div>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex items-center space-x-1 bg-white/50 backdrop-blur-sm rounded-2xl p-1 mb-8 w-fit"
      >
        {[
          { key: 'all', label: 'All Commands', icon: Filter },
          { key: 'success', label: 'Successful', icon: CheckCircle },
          { key: 'failed', label: 'Failed', icon: XCircle },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
              filter === key
                ? 'bg-primary text-white shadow-lg'
                : 'text-textSecondary hover:text-primary hover:bg-primary/5'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </motion.div>

      {/* Commands List */}
      <div className="space-y-4">
        {filteredCommands.map((command, index) => (
          <motion.div
            key={command.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className={`bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border ${getStatusColor(command.status)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {/* Command Header */}
                <div className="flex items-center space-x-3 mb-3">
                  {getStatusIcon(command.status)}
                  <div className="flex items-center space-x-2 text-textSecondary">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{command.timestamp}</span>
                  </div>
                </div>

                {/* Command Text */}
                <div className="mb-3">
                  <div className="flex items-start space-x-2">
                    <Mic className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-lg font-medium text-textPrimary">{command.command}</p>
                  </div>
                  <p className="text-sm text-textSecondary ml-6">Target: {command.device}</p>
                </div>

                {/* Response */}
                <div className="flex items-start space-x-2">
                  <Volume2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-textPrimary italic">{command.response}</p>
                </div>
              </div>

              {/* Status Badge */}
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                command.status === 'success' 
                  ? 'bg-success/10 text-success border border-success/20'
                  : 'bg-error/10 text-error border border-error/20'
              }`}>
                {command.status === 'success' ? 'Success' : 'Failed'}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredCommands.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Mic className="w-16 h-16 text-textSecondary/50 mx-auto mb-4" />
          <p className="text-textSecondary">No commands found for the selected filter.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default VoiceHistory;