import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import VoiceMicrophone from '../components/VoiceMicrophone';
import DeviceCard from '../components/DeviceCard';
import QuickStats from '../components/QuickStats';
import { Lightbulb, Fan, Thermometer, Tv, Music, Shield } from 'lucide-react';

const Dashboard = () => {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Living Room Lights', icon: Lightbulb, status: true, room: 'Living Room', power: '12W' },
    { id: 2, name: 'Bedroom Fan', icon: Fan, status: false, room: 'Bedroom', power: '75W' },
    { id: 3, name: 'Smart Thermostat', icon: Thermometer, status: true, room: 'Main', power: '5W', temp: '22°C' },
    { id: 4, name: 'Smart TV', icon: Tv, status: false, room: 'Living Room', power: '150W' },
    { id: 5, name: 'Sound System', icon: Music, status: true, room: 'Living Room', power: '45W' },
    { id: 6, name: 'Security System', icon: Shield, status: true, room: 'Main', power: '8W' },
  ]);

  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState('');

  const toggleDevice = (id) => {
    setDevices(prev => prev.map(device => 
      device.id === id ? { ...device, status: !device.status } : device
    ));
  };

  const handleVoiceCommand = (command) => {
    setLastCommand(command);
    // Simulate voice command processing
    setTimeout(() => {
      if (command.toLowerCase().includes('lights')) {
        const lightDevice = devices.find(d => d.name.toLowerCase().includes('light'));
        if (lightDevice) toggleDevice(lightDevice.id);
      }
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto"
    >
      {/* Welcome Header */}
      <div className="mb-8">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold text-textPrimary mb-2"
        >
          Welcome Back! 👋
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-textSecondary"
        >
          Your smart home is ready for voice commands
        </motion.p>
      </div>

      {/* Voice Control Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <VoiceMicrophone 
          isListening={isListening}
          onToggleListening={setIsListening}
          onVoiceCommand={handleVoiceCommand}
          lastCommand={lastCommand}
        />
      </motion.div>

      {/* Quick Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <QuickStats devices={devices} />
      </motion.div>

      {/* Device Grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-xl font-semibold text-textPrimary mb-6">Device Control</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device, index) => (
            <motion.div
              key={device.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <DeviceCard 
                device={device}
                onToggle={() => toggleDevice(device.id)}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;