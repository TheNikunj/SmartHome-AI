import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  Bluetooth, 
  Bell, 
  Shield, 
  Palette, 
  Volume2, 
  Moon,
  Sun,
  Plus,
  Trash2,
  Save,
  User
} from 'lucide-react';

const Settings = () => {
  const [settings, setSettings] = useState({
    theme: 'light',
    notifications: true,
    voiceVolume: 75,
    microphoneSensitivity: 60,
    autoDiscovery: true,
    securityMode: true,
  });

  const [devices, setDevices] = useState([
    { id: 1, name: 'Smart Light Bulb', type: 'Light', connection: 'WiFi', status: 'Connected' },
    { id: 2, name: 'Smart Thermostat', type: 'Climate', connection: 'WiFi', status: 'Connected' },
    { id: 3, name: 'Bluetooth Speaker', type: 'Audio', connection: 'Bluetooth', status: 'Disconnected' },
  ]);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const removeDevice = (deviceId) => {
    setDevices(prev => prev.filter(device => device.id !== deviceId));
  };

  const ToggleSwitch = ({ checked, onChange, label }) => (
    <div className="flex items-center justify-between">
      <span className="text-textPrimary font-medium">{label}</span>
      <motion.button
        className={`relative w-12 h-6 rounded-full transition-colors ${
          checked ? 'bg-primary' : 'bg-gray-300'
        }`}
        onClick={() => onChange(!checked)}
      >
        <motion.div
          className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md"
          animate={{ x: checked ? 26 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </div>
  );

  const SliderInput = ({ value, onChange, label, min = 0, max = 100 }) => (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-textPrimary font-medium">{label}</span>
        <span className="text-textSecondary">{value}%</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold text-textPrimary mb-2"
        >
          Settings ⚙️
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-textSecondary"
        >
          Customize your smart home assistant experience
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-textPrimary">General Settings</h3>
          </div>

          <div className="space-y-6">
            <ToggleSwitch
              checked={settings.notifications}
              onChange={(value) => handleSettingChange('notifications', value)}
              label="Push Notifications"
            />

            <ToggleSwitch
              checked={settings.autoDiscovery}
              onChange={(value) => handleSettingChange('autoDiscovery', value)}
              label="Auto-discover Devices"
            />

            <ToggleSwitch
              checked={settings.securityMode}
              onChange={(value) => handleSettingChange('securityMode', value)}
              label="Security Mode"
            />

            {/* Theme Selection */}
            <div>
              <span className="text-textPrimary font-medium mb-3 block">Theme</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleSettingChange('theme', 'light')}
                  className={`flex items-center justify-center space-x-2 p-3 rounded-xl border transition-all ${
                    settings.theme === 'light'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 text-textSecondary hover:border-primary/30'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  <span>Light</span>
                </button>
                <button
                  onClick={() => handleSettingChange('theme', 'dark')}
                  className={`flex items-center justify-center space-x-2 p-3 rounded-xl border transition-all ${
                    settings.theme === 'dark'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 text-textSecondary hover:border-primary/30'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  <span>Dark</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Voice Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Volume2 className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-textPrimary">Voice Settings</h3>
          </div>

          <div className="space-y-6">
            <SliderInput
              value={settings.voiceVolume}
              onChange={(value) => handleSettingChange('voiceVolume', value)}
              label="Voice Response Volume"
            />

            <SliderInput
              value={settings.microphoneSensitivity}
              onChange={(value) => handleSettingChange('microphoneSensitivity', value)}
              label="Microphone Sensitivity"
            />

            {/* Voice Commands Quick Test */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Volume2 className="w-4 h-4 text-primary" />
                <span className="font-medium text-primary">Voice Test</span>
              </div>
              <p className="text-sm text-textSecondary mb-3">Test your voice settings</p>
              <button className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors">
                Start Voice Test
              </button>
            </div>
          </div>
        </motion.div>

        {/* Device Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Wifi className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-textPrimary">Device Management</h3>
            </div>
            <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-xl hover:bg-primary/90 transition-colors">
              <Plus className="w-4 h-4" />
              <span>Add Device</span>
            </button>
          </div>

          <div className="space-y-4">
            {devices.map((device, index) => (
              <motion.div
                key={device.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-white/20"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {device.connection === 'WiFi' ? (
                      <Wifi className="w-5 h-5 text-primary" />
                    ) : (
                      <Bluetooth className="w-5 h-5 text-secondary" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-textPrimary">{device.name}</p>
                    <p className="text-sm text-textSecondary">{device.type} • {device.connection}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    device.status === 'Connected'
                      ? 'bg-success/10 text-success border border-success/20'
                      : 'bg-error/10 text-error border border-error/20'
                  }`}>
                    {device.status}
                  </span>
                  <button
                    onClick={() => removeDevice(device.id)}
                    className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8 flex justify-end"
      >
        <button className="flex items-center space-x-2 bg-success text-white px-8 py-3 rounded-xl hover:bg-success/90 transition-colors shadow-lg">
          <Save className="w-5 h-5" />
          <span>Save Settings</span>
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Settings;