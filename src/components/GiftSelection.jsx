import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../config/data';
import { Gift, Heart } from 'lucide-react';

export default function GiftSelection({ onSelect }) {
  const [openedBoxId, setOpenedBoxId] = useState(null);

  const handleBoxClick = (id) => {
    if (openedBoxId !== id) {
      setOpenedBoxId(id);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 h-screen overflow-y-auto bg-[#fdfbf7]">
      <div className="text-center mt-8 mb-12">
        <h2 className="text-3xl md:text-5xl font-serif text-rose-800 mb-4 drop-shadow-sm">Choose your surprise 🎁</h2>
        <p className="text-rose-900/60 font-medium text-lg">I picked these just for you. Tap a box to unwrap it! ❤️</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-20 max-w-5xl mx-auto w-full">
        {birthdayConfig.gifts.map((gift, i) => {
          const isOpened = openedBoxId === gift.id;

          return (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              key={gift.id}
              className="relative w-full aspect-square md:aspect-[4/5] perspective-[1000px]"
            >
              <AnimatePresence mode="wait">
                {!isOpened ? (
                  /* The Wrapped Box */
                  <motion.div
                    key="box"
                    exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                    transition={{ duration: 0.5 }}
                    onClick={() => handleBoxClick(gift.id)}
                    className="absolute inset-0 bg-rose-500 rounded-2xl shadow-xl flex items-center justify-center cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all group overflow-hidden border-4 border-rose-600"
                  >
                    {/* Ribbons */}
                    <div className="absolute inset-y-0 w-12 bg-white/20 backdrop-blur-sm shadow-sm group-hover:bg-white/30 transition-colors"></div>
                    <div className="absolute inset-x-0 h-12 bg-white/20 backdrop-blur-sm shadow-sm group-hover:bg-white/30 transition-colors"></div>
                    
                    <div className="relative z-10 bg-white p-5 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                      <Gift size={48} className="text-rose-500" strokeWidth={1.5} />
                    </div>
                    <p className="absolute bottom-6 text-white font-medium tracking-widest uppercase text-sm drop-shadow-md">Tap to open</p>
                  </motion.div>
                ) : (
                  /* The Unboxed Gift */
                  <motion.div
                    key="gift"
                    initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                    className="absolute inset-0 bg-white rounded-2xl p-5 shadow-2xl flex flex-col border-2 border-rose-100"
                  >
                      <div className="relative w-full h-1/2 mb-4 rounded-xl overflow-hidden shadow-inner">
                        <img src={gift.image} alt={gift.name} className="w-full h-full object-cover" />
                      </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-xl text-gray-800 leading-tight mb-2">{gift.name}</h3>
                        <p className="text-sm text-gray-500 italic mb-2">"{gift.message}"</p>
                        <p className="text-xs text-rose-500 font-medium">⚡ Arrives in {gift.eta}</p>
                      </div>
                      
                      <button 
                        onClick={() => onSelect(gift)}
                        className="w-full mt-4 bg-rose-600 hover:bg-rose-700 text-white py-3 rounded-xl font-medium transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                      >
                        I want this! <Heart size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      
      <div className="text-center text-sm text-rose-900/40 mt-auto pb-4 font-medium tracking-wide">
        Payment? Don’t worry about that. That’s my job. 😌❤️
      </div>
    </div>
  );
}
