import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, ChevronRight, MapPin, Sun, CloudRain, Cloud, Thermometer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BookingSystem = () => {
  const [selectedGround, setSelectedGround] = useState(null);
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedSlot, setSelectedSlot] = useState(null);

  const grounds = [
    { id: 1, name: "Shivaji Park Gally", loc: "Sector 12", price: "Free" },
    { id: 2, name: "C-Block Parking", loc: "Old Market", price: "₹200/hr" },
    { id: 3, name: "Railway Ground", loc: "Station Rd", price: "Free" },
  ];

  const slots = [
    { time: "06:00 AM", status: "available", weather: { type: 'Clear', temp: '22°C', icon: Sun } },
    { time: "07:30 AM", status: "booked", weather: { type: 'Clear', temp: '24°C', icon: Sun } },
    { time: "09:00 AM", status: "available", weather: { type: 'Cloudy', temp: '26°C', icon: Cloud } },
    { time: "04:00 PM", status: "available", weather: { type: 'Showers', temp: '30°C', icon: CloudRain } },
    { time: "05:30 PM", status: "booked", weather: { type: 'Cloudy', temp: '28°C', icon: Cloud } },
    { time: "07:00 PM", status: "available", weather: { type: 'Clear', temp: '26°C', icon: Sun } },
  ];

  const selectedSlotData = slots.find(s => s.time === selectedSlot);

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-10">
        <h2 className="street-font text-5xl tracking-tighter text-white uppercase italic">Ground Slotter</h2>
        <p className="text-text-muted mt-2">Secure your turf before the lights go out.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
        {/* Step 1: Pick Ground */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2 text-neon-green mb-2">
            <div className="w-6 h-6 rounded-full bg-neon-green text-black flex items-center justify-center text-[10px] font-bold">1</div>
            <span className="text-xs font-bold uppercase tracking-widest">Select Turf</span>
          </div>
          <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            {grounds.map(g => (
              <button
                key={g.id}
                onClick={() => setSelectedGround(g)}
                className={`w-full text-left p-5 rounded-2xl border transition-all ${
                  selectedGround?.id === g.id 
                  ? 'bg-neon-green/10 border-neon-green' 
                  : 'bg-white/5 border-white/5 hover:border-white/20'
                }`}
              >
                <div className="font-bold text-lg mb-1">{g.name}</div>
                <div className="flex justify-between items-center text-xs">
                  <div className="text-text-muted flex items-center space-x-1">
                    <MapPin size={12} />
                    <span>{g.loc}</span>
                  </div>
                  <div className="text-neon-green font-bold">{g.price}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Date & Slots */}
        <div className={`flex flex-col space-y-4 transition-opacity ${!selectedGround ? 'opacity-30 pointer-events-none' : ''}`}>
          <div className="flex items-center space-x-2 text-neon-green mb-2">
            <div className="w-6 h-6 rounded-full bg-neon-green text-black flex items-center justify-center text-[10px] font-bold">2</div>
            <span className="text-xs font-bold uppercase tracking-widest">Pick Time</span>
          </div>
          
          <div className="flex space-x-2 mb-4">
            {['Today', 'Tomorrow', 'Mon', 'Tue'].map(d => (
              <button 
                key={d}
                onClick={() => setSelectedDate(d)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-tighter border ${
                  selectedDate === d ? 'border-neon-green text-neon-green' : 'border-white/10 text-text-muted'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {slots.map((s, idx) => {
              const WIcon = s.weather.icon;
              return (
                <button
                  key={idx}
                  disabled={s.status === 'booked'}
                  onClick={() => setSelectedSlot(s.time)}
                  className={`p-4 rounded-xl border text-center transition-all group ${
                    s.status === 'booked' 
                    ? 'bg-white/5 border-white/5 opacity-40 cursor-not-allowed' 
                    : selectedSlot === s.time
                      ? 'bg-neon-green text-black border-neon-green'
                      : 'bg-white/5 border-white/5 hover:border-neon-green/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <Clock size={16} className={`${selectedSlot === s.time ? 'text-black' : 'text-text-muted'}`} />
                    <div className={`flex items-center space-x-1 text-[10px] font-bold ${selectedSlot === s.time ? 'text-black' : 'text-neon-green'}`}>
                       <WIcon size={12} />
                       <span>{s.weather.temp}</span>
                    </div>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-tight">{s.time}</div>
                  <div className={`text-[8px] uppercase tracking-widest mt-1 ${selectedSlot === s.time ? 'text-black/60' : 'text-text-muted'}`}>
                    {s.weather.type}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Checkout */}
        <div className={`flex flex-col justify-between p-8 glass border-neon-green/20 relative overflow-hidden transition-opacity ${!selectedSlot ? 'opacity-30 pointer-events-none' : ''}`}>
          <div className="absolute top-0 right-0 p-4">
             <CheckCircle className="text-neon-green opacity-20" size={80} />
          </div>
          
          <div>
            <div className="flex items-center space-x-2 text-neon-green mb-6">
              <div className="w-6 h-6 rounded-full bg-neon-green text-black flex items-center justify-center text-[10px] font-bold">3</div>
              <span className="text-xs font-bold uppercase tracking-widest">Confirm Run</span>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Target Ground</div>
                <div className="text-xl font-bold text-white uppercase italic tracking-tighter">{selectedGround?.name || "---"}</div>
              </div>
              <div className="flex justify-between">
                <div>
                  <div className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Date</div>
                  <div className="font-bold text-white">{selectedDate}</div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Session</div>
                  <div className="font-bold text-white">{selectedSlot || "---"}</div>
                </div>
              </div>

              <AnimatePresence>
                {selectedSlotData && (
                  <motion.div 
                    key="weather-badge"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-neon-green/10 rounded-xl text-neon-green">
                        {(() => {
                           const Icon = selectedSlotData.weather.icon;
                           return <Icon size={20} />;
                        })()}
                      </div>
                      <div>
                        <div className="text-[10px] text-text-muted uppercase tracking-widest">Gally Forecast</div>
                        <div className="text-sm font-bold">{selectedSlotData.weather.type}</div>
                      </div>
                    </div>
                    <div className="text-right">
                       <div className="text-xl font-bold text-neon-green">{selectedSlotData.weather.temp}</div>
                       <div className="text-[8px] text-text-muted uppercase tracking-widest">Predicted</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {selectedSlotData?.weather.type === 'Showers' && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-[10px] font-bold uppercase tracking-wider animate-pulse flex items-center space-x-2">
                   <Zap size={12} />
                   <span>Rain Alert: High chance of wet pitch!</span>
                </div>
              )}
            </div>
          </div>

          <button className="w-full bg-neon-green text-black py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-neon-green-glow hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3 mt-8">
            <span>Lock the Ground</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;
