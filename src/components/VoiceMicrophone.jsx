import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Volume2 } from 'lucide-react';

const VoiceMicrophone = ({ isListening, onToggleListening, onVoiceCommand, lastCommand }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleMicClick = () => {
    onToggleListening(!isListening);
    
    if (!isListening) {
      // Simulate voice recognition
      setIsProcessing(true);
      setTimeout(() => {
        const mockCommands = [
          'Turn on living room lights',
          'Set temperature to 22 degrees',
          'Turn off bedroom fan',
          'Play music in living room'
        ];
        const randomCommand = mockCommands[Math.floor(Math.random() * mockCommands.length)];
        onVoiceCommand(randomCommand);
        setIsProcessing(false);
        onToggleListening(false);
      }, 3000);
    }
  };

  return (
    <div className="text-center">
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
        {/* Microphone Button */}
        <motion.div
          className="relative mx-auto w-24 h-24 mb-6"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.button
            onClick={handleMicClick}
            className={`w-full h-full rounded-full flex items-center justify-center transition-all duration-300 ${
              isListening 
                ? 'bg-error text-white shadow-lg animate-pulse-glow' 
                : 'bg-primary text-white shadow-lg hover:bg-primary/90'
            }`}
            animate={isListening ? { scale: [1, 1.1, 1] } : { scale: 1 }}
            transition={isListening ? { repeat: Infinity, duration: 1.5 } : {}}
          >
            {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
          </motion.button>

          {/* Voice Visualization Rings */}
          {isListening && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-secondary/40"
                animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
              />
            </>
          )}
        </motion.div>

        {/* Status Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4"
        >
          <h3 className="text-xl font-semibold text-textPrimary mb-2">
            {isListening ? 'Listening...' : isProcessing ? 'Processing...' : 'Voice Assistant'}
          </h3>
          <p className="text-textSecondary">
            {isListening ? 'Speak your command' : 'Tap to activate voice control'}
          </p>
        </motion.div>

        {/* Last Command Display */}
        {lastCommand && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-success/10 border border-success/20 rounded-2xl p-4 max-w-md mx-auto"
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Volume2 className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-success">Last Command</span>
            </div>
            <p className="text-textPrimary text-sm">{lastCommand}</p>
          </motion.div>
        )}

        {/* Voice Tips */}
        <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-textSecondary">
          <div className="bg-primary/5 rounded-lg p-2">
            <span className="font-medium">💡 "Turn on lights"</span>
          </div>
          <div className="bg-secondary/5 rounded-lg p-2">
            <span className="font-medium">🌡️ "Set temperature"</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceMicrophone;