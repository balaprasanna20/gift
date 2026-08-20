import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Fireflies Background Component
const Fireflies = () => {
  const [fireflies, setFireflies] = useState([]);

  useEffect(() => {
    setFireflies(Array.from({ length: 40 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10,
      xOffset1: (Math.random() - 0.5) * 100,
      xOffset2: (Math.random() - 0.5) * 200,
    })));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 fixed">
      {fireflies.map((ff) => (
        <motion.div
          key={ff.id}
          className="absolute rounded-full bg-amber-300 shadow-[0_0_10px_3px_rgba(251,191,36,0.5)]"
          style={{ width: ff.size, height: ff.size, left: `${ff.left}%`, bottom: -20 }}
          animate={{
            y: [0, -window.innerHeight - 50],
            x: [0, ff.xOffset1, ff.xOffset2],
            opacity: [0, 0.8, 0, 0.8, 0],
          }}
          transition={{
            duration: ff.duration,
            repeat: Infinity,
            delay: ff.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

const LetterCard = ({ data, onHoverStart, onHoverEnd }) => {
  return (
    <div 
      className="relative w-10 h-14 sm:w-14 sm:h-20 md:w-16 md:h-24 lg:w-20 lg:h-28 cursor-pointer z-10 transition-transform hover:scale-110"
      onMouseEnter={() => onHoverStart(data.id)}
      onMouseLeave={() => onHoverEnd()}
      onClick={() => onHoverStart(data.id)} // For mobile support
      style={{ perspective: '1000px' }}
    >
      <div
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT: The Dark Letter */}
        <div 
          className="absolute inset-0 bg-[#e8dccb] flex items-center justify-center rounded-sm sm:rounded-md shadow-md border border-[#c1a78d]"
          style={{ 
            backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')"
          }}
        >
          <span className="text-xl sm:text-2xl md:text-3xl font-serif font-black text-amber-950 drop-shadow-sm">
            {data.letter}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function PhotoScatter({ onNext }) {
  const [hoveredId, setHoveredId] = useState(null);
  
  // The magic 40-letter phrase
  const wordsConfig = ["SUNANDHA", "YOU", "ARE", "THE", "BEST", "THING", "IN", "MY", "ENTIRE", "LIFE"];
  
  // Generate the grid mapping each letter to a photo (40 photos from 5.jpg to 44.jpg)
  const gridData = useMemo(() => {
    let photoIndex = 5;
    return wordsConfig.map((word, wordIndex) => {
      return word.split('').map((letter, letterIndex) => {
        const data = {
          id: `${wordIndex}-${letterIndex}`,
          letter,
          src: `/photos/${photoIndex}.jpg`
        };
        photoIndex++;
        return data;
      });
    });
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#0a0503] flex flex-col items-center select-none overflow-hidden">
      
      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-950/20 via-[#0a0503] to-[#0a0503] pointer-events-none z-0 fixed"></div>
      
      {/* Floating Fireflies */}
      <Fireflies />
      
      {/* Header Area (Fixed) */}
      <div className="relative z-50 text-center px-4 pt-10 pb-4 shrink-0 w-full bg-gradient-to-b from-[#0a0503] to-transparent">
        <h2 className="text-orange-100 font-serif text-3xl md:text-5xl tracking-widest drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] font-light">
          Our Memories
        </h2>
        <p className="text-orange-200/60 italic mt-2 md:mt-3 text-sm md:text-base animate-pulse">
          Tap each letter to reveal the magic ❤️
        </p>
      </div>

      {/* Scrollable Puzzle Grid Area */}
      <div className="flex-1 w-full overflow-y-auto custom-scrollbar relative z-10 pb-40 pt-4 px-4">
        <div className="flex flex-row flex-wrap justify-center content-start gap-x-6 gap-y-6 md:gap-x-12 max-w-6xl mx-auto">
          {gridData.map((wordRow, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="flex flex-row flex-nowrap justify-center gap-1 sm:gap-2"
            >
              {wordRow.map((data) => (
                <LetterCard 
                  key={data.id} 
                  data={data} 
                  onHoverStart={(id) => setHoveredId(id)}
                  onHoverEnd={() => setHoveredId(null)}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-[#0a0503] to-transparent z-50 flex items-center justify-center pointer-events-none">
        <button 
          onClick={onNext}
          className="px-8 py-3 bg-white/10 backdrop-blur-xl border border-white/20 text-orange-50 rounded-full font-sans tracking-widest uppercase text-xs shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:bg-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 pointer-events-auto"
        >
          Continue
        </button>
      </div>

      {/* The Full Screen Popup Modal (Pointer events none so hover scrubbing works!) */}
      <AnimatePresence>
        {hoveredId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            {/* Dark Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md pointer-events-none"
            />
            
            {/* The Huge Photo */}
            {(() => {
              const activeData = gridData.flat().find(d => d.id === hoveredId);
              if (!activeData) return null;
              return (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="relative w-[85vw] h-[70vh] max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl aspect-[3/4] z-10 pointer-events-none shadow-2xl rounded-2xl overflow-hidden border-4 border-white/20 bg-black flex flex-col"
                  style={{ perspective: '2000px' }}
                >
                  <img 
                    src={activeData.src} 
                    className="w-full h-full object-contain filter contrast-110" 
                    alt="Memory" 
                    draggable={false}
                  />
                  
                  {/* Subtle letter indicator */}
                  <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                    <span className="text-white font-serif text-2xl drop-shadow-md">{activeData.letter}</span>
                  </div>
                </motion.div>
              );
            })()}
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
