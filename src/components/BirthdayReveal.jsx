import React from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/data';
import FloatingHearts from './FloatingHearts';
import Confetti from 'react-confetti';

export default function BirthdayReveal({ onNext }) {
  const width = window.innerWidth;
  const height = window.innerHeight;

  // The 4 photos hanging from a rope
  const photos = [
    { id: 1, src: '/photos/1.jpg', rotate: -5, yOffset: 10, stringLen: 'h-8' },
    { id: 2, src: '/photos/2.jpg', rotate: 3, yOffset: 40, stringLen: 'h-16' },
    { id: 3, src: '/photos/3.jpg', rotate: -4, yOffset: 20, stringLen: 'h-12' },
    { id: 4, src: '/photos/4.jpg', rotate: 6, yOffset: 50, stringLen: 'h-24' },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between items-center text-center bg-brand-rose text-white h-screen cursor-pointer relative overflow-hidden pt-12 pb-16" onClick={onNext}>
      <FloatingHearts />
      <Confetti width={width} height={height} recycle={false} numberOfPieces={150} colors={['#ffffff', '#FFD1DC', '#FFFDD0']} />

      {/* Hanging Photos Section */}
      <div className="relative w-full h-[60vh] flex justify-center">
        
        {/* The Main Horizontal Rope (SVG for a realistic slight curve) */}
        <div className="absolute top-0 left-[-10%] right-[-10%] h-12 overflow-hidden pointer-events-none opacity-60">
           <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full">
             <path d="M 0 0 Q 500 80 1000 0" fill="transparent" stroke="#fcd34d" strokeWidth="2" />
           </svg>
        </div>
        
        <div className="relative w-full max-w-5xl flex justify-around px-2 md:px-10">
          {photos.map((photo, index) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, y: -200, rotate: photo.rotate - 20 }}
              animate={{ opacity: 1, y: 0, rotate: photo.rotate }}
              transition={{ 
                duration: 1.5, 
                delay: 0.5 + (index * 0.2), 
                type: "spring", 
                bounce: 0.4 
              }}
              className="relative flex flex-col items-center"
              style={{ marginTop: photo.yOffset }}
            >
              {/* Vertical String */}
              <div className={`w-[1px] md:w-[2px] bg-yellow-200/60 shadow-sm ${photo.stringLen}`}></div>
              
              {/* Clothespin / Peg */}
              <div className="w-2 h-4 md:w-3 md:h-6 bg-amber-800/90 rounded-sm -mt-2 z-20 shadow-[0_2px_4px_rgba(0,0,0,0.5)]"></div>
              
              {/* The Polaroid Photo */}
              <div className="p-2 md:p-3 pb-8 md:pb-12 bg-white shadow-[0_15px_30px_rgba(0,0,0,0.4)] rounded-sm -mt-2 md:-mt-3 z-10 border border-gray-100 hover:scale-105 transition-transform duration-300">
                <img 
                  src={photo.src} 
                  alt={`Memory ${photo.id}`} 
                  className="w-20 h-28 md:w-44 md:h-60 object-cover border border-gray-200"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Text Section at the Bottom */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 2, ease: "easeOut" }}
        className="z-10 px-4 mt-auto mb-10"
      >
        <h1 className="text-4xl md:text-6xl font-serif mb-3 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] font-bold tracking-wide">
          Once again Happy Birthday, {birthdayConfig.name} ❤️
        </h1>
        <h2 className="text-3xl md:text-4xl font-serif text-yellow-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] mb-6 font-medium">
          Enjoy the day!
        </h2>
        <p className="italic text-white/80 font-medium text-sm md:text-base animate-pulse">(Tap anywhere to continue)</p>
      </motion.div>
    </div>
  );
}
