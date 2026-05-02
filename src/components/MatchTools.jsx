import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Users, MessageSquare, Hand, RotateCcw } from 'lucide-react';

const MatchTools = () => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [tossResult, setTossResult] = useState(null);
  const [pollVotes, setPollVotes] = useState({ yes: 8, no: 2 });
  const [userVoted, setUserVoted] = useState(false);

  const flipCoin = () => {
    setIsFlipping(true);
    setTossResult(null);
    setTimeout(() => {
      const result = Math.random() > 0.5 ? 'HEADS' : 'TAILS';
      setTossResult(result);
      setIsFlipping(false);
    }, 1500);
  };

  const castVote = (type) => {
    if (userVoted) return;
    setPollVotes(prev => ({ ...prev, [type]: prev[type] + 1 }));
    setUserVoted(true);
  };

  return (
    <div className="p-8 h-full flex flex-col lg:flex-row gap-8">
      {/* Toss Section */}
      <div className="flex-1 glass p-8 flex flex-col items-center justify-center border-neon-green/20 overflow-hidden relative">
        <div className="absolute top-6 left-8 flex items-center space-x-2 text-neon-green">
           <Zap size={18} />
           <span className="street-font text-xl tracking-wider uppercase">The Big Toss</span>
        </div>

        <div className="relative mb-12">
          <motion.div
            animate={isFlipping ? {
              rotateY: [0, 180, 360, 540, 720, 900, 1080],
              y: [0, -150, 0],
              scale: [1, 1.2, 1]
            } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-32 h-32 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-400 border-4 border-neon-green flex items-center justify-center shadow-2xl shadow-neon-green-glow"
          >
            <span className="street-font text-4xl text-black select-none">
              {tossResult ? tossResult[0] : '?'}
            </span>
          </motion.div>
          
          <AnimatePresence>
            {tossResult && !isFlipping && (
              <motion.div
                key="toss-result-badge"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-neon-green text-black px-4 py-1 rounded-full font-black text-xs tracking-[0.3em]"
              >
                {tossResult}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={flipCoin}
          disabled={isFlipping}
          className="bg-white/10 hover:bg-neon-green hover:text-black border border-white/20 px-10 py-4 rounded-2xl font-bold uppercase tracking-[0.2em] transition-all flex items-center space-x-3"
        >
          {isFlipping ? 'FLIPPING...' : tossResult ? 'RE-TOSS' : 'FLIP COIN'}
          {!isFlipping && <RotateCcw size={18} />}
        </button>
      </div>

      {/* Match Poll Section */}
      <div className="w-full lg:w-[400px] flex flex-col space-y-6">
        <div className="glass p-6 border-white/10">
          <div className="flex items-center space-x-3 mb-6">
            <Users size={24} className="text-neon-green" />
            <h3 className="street-font text-2xl text-white italic tracking-wide">MATCH POLL</h3>
          </div>
          
          <div className="mb-8">
            <h4 className="text-lg font-bold mb-2 uppercase tracking-tighter">Match at Shivaji Park?</h4>
            <p className="text-xs text-text-muted">Target: Tomorrow, 5:30 PM. Who's in?</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase mb-1">
                <span className="text-neon-green">I'm In</span>
                <span>{pollVotes.yes} Votes</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(pollVotes.yes / (pollVotes.yes + pollVotes.no)) * 100}%` }}
                  className="h-full bg-neon-green"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase mb-1">
                <span className="text-red-500">Can't Make It</span>
                <span>{pollVotes.no} Votes</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(pollVotes.no / (pollVotes.yes + pollVotes.no)) * 100}%` }}
                  className="h-full bg-red-500"
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button 
              onClick={() => castVote('yes')}
              disabled={userVoted}
              className={`flex-1 py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 transition-all ${
                userVoted ? 'bg-white/5 text-text-muted opacity-50' : 'bg-neon-green text-black hover:scale-[1.02]'
              }`}
            >
              <Hand size={16} />
              <span>Count Me In</span>
            </button>
            <button 
              onClick={() => castVote('no')}
              disabled={userVoted}
              className={`flex-1 py-4 rounded-xl font-bold uppercase tracking-widest text-xs border transition-all ${
                userVoted ? 'bg-white/5 text-text-muted opacity-50 border-white/5' : 'border-white/20 text-white hover:bg-white/5'
              }`}
            >
              <span>Nope</span>
            </button>
          </div>
        </div>

        <div className="glass p-6 border-white/5 flex items-center space-x-4">
           <div className="w-12 h-12 rounded-xl bg-neon-green/10 flex items-center justify-center text-neon-green">
              <MessageSquare size={24} />
           </div>
           <div>
              <div className="font-bold text-sm">Squad Chat</div>
              <div className="text-[10px] text-text-muted uppercase tracking-widest">3 New Messages</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MatchTools;
