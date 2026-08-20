import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/data';
import { ChevronRight, Music, VolumeX, ChevronDown } from 'lucide-react';

export default function MemoryGallery({ onNext }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio('/romantic.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => {
        console.log("Audio play failed, likely file not found yet. Please add romantic.mp3 to public folder.");
      });
    }
    setIsPlaying(!isPlaying);
  };

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.6 }
    }
  };

  const charVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  return (
    <div className="relative w-full h-screen overflow-y-auto overflow-x-hidden bg-black font-serif scroll-smooth snap-y snap-mandatory">
      
      {/* Fixed Background (Sunset Blur) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1494548162494-384bba4ab999?auto=format&fit=crop&q=80&w=2000" 
          alt="background" 
          className="w-full h-full object-cover opacity-60 filter blur-[40px] scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-orange-950/30 to-[#0a0503]"></div>
      </div>

      {/* Music Control */}
      <div className="fixed top-8 right-8 z-50">
        <button 
          onClick={toggleMusic}
          className="bg-black/30 hover:bg-black/50 p-4 rounded-full backdrop-blur-md text-orange-200 border border-orange-200/20 transition-all shadow-xl"
          title="Play Music"
        >
          {isPlaying ? <Music size={24} /> : <VolumeX size={24} className="opacity-50" />}
        </button>
      </div>


      {/* Memories */}
      {birthdayConfig.memories.map((mem) => (
        <section 
          key={mem.id} 
          className="relative z-10 min-h-screen flex flex-col items-center justify-center snap-center px-4 py-10"
        >
          {/* The Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} 
            className="w-full max-w-4xl relative mb-12 rounded-xl overflow-hidden group bg-black/20 backdrop-blur-sm shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/5"
          >
             <img 
               src={mem.image} 
               alt={mem.title} 
               className="w-full h-auto max-h-[60vh] object-contain p-4 md:p-8 filter sepia-[0.1] contrast-[1.05]"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end justify-center pb-8 pointer-events-none">
                <span className="text-orange-200/90 tracking-[0.4em] uppercase text-sm md:text-base font-sans font-light">{mem.date}</span>
             </div>
          </motion.div>

          {/* The Text (Typewriter effect) */}
          <div className="w-full max-w-3xl text-center px-4">
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.8 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl md:text-5xl text-orange-100 mb-6 drop-shadow-md font-medium"
            >
              {mem.title}
            </motion.h2>

            <motion.p
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.8 }}
              className="text-xl md:text-3xl text-orange-200/80 italic leading-relaxed min-h-[4rem]"
            >
              {mem.caption.split("").map((char, i) => (
                <motion.span key={i} variants={charVariants}>
                  {char}
                </motion.span>
              ))}
            </motion.p>
          </div>
        </section>
      ))}

      {/* Outro / Next Button */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center snap-center px-6 text-center">
         <motion.div
           initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
           whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
           viewport={{ once: false, amount: 0.6 }}
           transition={{ duration: 1.2 }}
         >
           <h2 className="text-3xl md:text-4xl text-orange-200/90 italic mb-16 font-light">...and so many more to come.</h2>
           <button 
             onClick={onNext}
             className="px-10 py-5 bg-orange-950/40 hover:bg-orange-900/60 backdrop-blur-md border border-orange-500/40 text-orange-100 rounded-full font-sans tracking-widest uppercase flex items-center gap-4 transition-all mx-auto shadow-2xl hover:shadow-[0_0_40px_rgba(234,88,12,0.4)] hover:scale-105"
           >
             Continue <ChevronRight size={24} />
           </button>
         </motion.div>
      </section>

    </div>
  );
}
