import React, { useState } from 'react';
import { Plus, Users, User, Phone, Zap, Star, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TeamManager = () => {
  const [teams, setTeams] = useState([
    {
      id: 1,
      name: "The Alley Cats",
      players: [
        { name: "Rahul 'Rocket'", specialty: "Fast Bowler", phone: "9876543210" },
        { name: "Sammy 'Sixer'", specialty: "Batsman", phone: "9876543211" }
      ]
    }
  ]);

  const [showAddPlayer, setShowAddPlayer] = useState(null); // teamId
  const [newPlayer, setNewPlayer] = useState({ name: '', specialty: 'Batsman', phone: '' });

  const addPlayer = (teamId) => {
    if (!newPlayer.name || !newPlayer.phone) return;
    setTeams(teams.map(t => 
      t.id === teamId ? { ...t, players: [...t.players, newPlayer] } : t
    ));
    setNewPlayer({ name: '', specialty: 'Batsman', phone: '' });
    setShowAddPlayer(null);
  };

  const createTeam = () => {
    const name = prompt("Enter Squad Name:");
    if (name) {
      setTeams([...teams, { id: Date.now(), name, players: [] }]);
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="street-font text-5xl tracking-tighter text-white">SQUAD DEPOT</h2>
          <p className="text-text-muted mt-2">Recruit your legends and manage the bench.</p>
        </div>
        <button 
          onClick={createTeam}
          className="flex items-center space-x-2 bg-neon-green text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 shadow-lg shadow-neon-green-glow"
        >
          <Plus size={20} />
          <span>CREATE SQUAD</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {teams.map((team) => (
          <motion.div 
            key={team.id} 
            className="glass p-6 border-white/5 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-green/5 blur-3xl rounded-full"></div>
            
            <div className="flex justify-between items-center mb-6">
              <h3 className="street-font text-2xl text-neon-green tracking-wide uppercase italic">{team.name}</h3>
              <div className="flex items-center space-x-2 text-text-muted">
                <Users size={16} />
                <span className="text-xs font-bold">{team.players.length} PLAYERS</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {team.players.map((player, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all group">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-gray flex items-center justify-center text-neon-green">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">{player.name}</div>
                      <div className="text-[10px] text-text-muted uppercase tracking-widest flex items-center space-x-1">
                        <Zap size={10} className="text-neon-green" />
                        <span>{player.specialty}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href={`tel:${player.phone}`} className="p-2 bg-white/5 rounded-lg text-text-muted hover:text-white">
                      <Phone size={14} />
                    </a>
                    <button className="p-2 bg-red-500/10 rounded-lg text-red-500/50 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <AnimatePresence>
              {showAddPlayer === team.id ? (
                <motion.div 
                  key="add-player-form"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 pt-4 border-t border-white/10"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      placeholder="Player Name" 
                      className="bg-accent-gray border-none rounded-xl p-3 text-sm outline-none ring-1 ring-white/10 focus:ring-neon-green transition-all"
                      value={newPlayer.name}
                      onChange={e => setNewPlayer({...newPlayer, name: e.target.value})}
                    />
                    <select 
                      className="bg-accent-gray border-none rounded-xl p-3 text-sm outline-none ring-1 ring-white/10 focus:ring-neon-green appearance-none"
                      value={newPlayer.specialty}
                      onChange={e => setNewPlayer({...newPlayer, specialty: e.target.value})}
                    >
                      <option>Batsman</option>
                      <option>Fast Bowler</option>
                      <option>Spinner</option>
                      <option>All-rounder</option>
                      <option>Wicketkeeper</option>
                    </select>
                  </div>
                  <input 
                    placeholder="Contact Number" 
                    className="w-full bg-accent-gray border-none rounded-xl p-3 text-sm outline-none ring-1 ring-white/10 focus:ring-neon-green"
                    value={newPlayer.phone}
                    onChange={e => setNewPlayer({...newPlayer, phone: e.target.value})}
                  />
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => addPlayer(team.id)}
                      className="flex-1 bg-neon-green text-black py-3 rounded-xl font-bold uppercase tracking-widest text-xs"
                    >
                      ENLIST PLAYER
                    </button>
                    <button 
                      onClick={() => setShowAddPlayer(null)}
                      className="px-6 bg-white/5 text-text-muted py-3 rounded-xl font-bold uppercase tracking-widest text-xs"
                    >
                      CANCEL
                    </button>
                  </div>
                </motion.div>
              ) : (
                <button 
                  onClick={() => setShowAddPlayer(team.id)}
                  className="w-full border-2 border-dashed border-white/10 p-4 rounded-2xl text-text-muted hover:border-neon-green/50 hover:text-neon-green transition-all flex items-center justify-center space-x-2"
                >
                  <Plus size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Add Recruit</span>
                </button>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TeamManager;
