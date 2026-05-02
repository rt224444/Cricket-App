import React, { useState } from 'react';
import { MapPin, Users, Calendar, Trophy, Zap, Plus, Search, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import GallyMap from './components/GallyMap';
import TeamManager from './components/TeamManager';
import BookingSystem from './components/BookingSystem';
import MatchTools from './components/MatchTools';

function App() {
  const [activeTab, setActiveTab] = useState('map');

  const navItems = [
    { id: 'map', label: 'Grounds', icon: MapPin },
    { id: 'teams', label: 'Teams', icon: Users },
    { id: 'booking', label: 'Bookings', icon: Calendar },
    { id: 'match', label: 'Match Box', icon: Trophy },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-24 lg:w-64 glass m-4 mr-0 rounded-3xl flex flex-col items-center lg:items-stretch p-6 space-y-8 z-50">
        <div className="flex items-center justify-center lg:justify-start space-x-3 px-2">
          <div className="w-10 h-10 bg-neon-green rounded-xl flex items-center justify-center shadow-lg shadow-neon-green-glow">
            <Zap className="text-black fill-current" size={24} />
          </div>
          <h1 className="street-font text-2xl hidden lg:block tracking-tighter">GALLY CRICKET</h1>
        </div>

        <div className="flex-1 flex flex-col space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-4 p-4 rounded-2xl transition-all ${
                activeTab === item.id 
                ? 'bg-neon-green text-black shadow-lg shadow-neon-green-glow' 
                : 'hover:bg-white/5 text-text-muted hover:text-white'
              }`}
            >
              <item.icon size={24} />
              <span className="font-semibold hidden lg:block">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="hidden lg:block glass p-4 rounded-2xl bg-white/5">
          <div className="flex items-center space-x-2 text-neon-green mb-2">
            <Info size={16} />
            <span className="text-xs font-bold uppercase">Pro Tip</span>
          </div>
          <p className="text-xs text-text-muted">Use the 'Match Box' to toss before you start!</p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full glass rounded-3xl overflow-hidden border border-white/5 relative"
          >
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            {activeTab === 'map' && <GallyMap />}
            {activeTab === 'teams' && <TeamManager />}
            {activeTab === 'booking' && <BookingSystem />}
            {activeTab === 'match' && <MatchTools />}
          </motion.div>
        </AnimatePresence>

        {/* Decorative Neon Ring */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-neon-green/10 blur-[100px] rounded-full"></div>
      </main>
    </div>
  );
}

export default App;
