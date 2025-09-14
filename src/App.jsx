import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import VoiceHistory from './pages/VoiceHistory';
import Settings from './pages/Settings';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Router>
        <div className="flex flex-col h-screen">
          <Navigation />
          <main className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/history" element={<VoiceHistory />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
      </Router>
    </div>
  );
}

export default App;