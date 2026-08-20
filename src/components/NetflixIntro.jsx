import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function NetflixIntro({ onNext }) {
  const [zooming, setZooming] = useState(false);

  useEffect(() => {
    // Start the smooth cinematic zoom out after 2.5 seconds
    const zoomTimer = setTimeout(() => {
      setZooming(true);
    }, 2500);
    
    // Complete the intro and move to login smoothly after 4.5 seconds
    const nextTimer = setTimeout(() => {
      onNext();
    }, 4500);
    
    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(nextTimer);
    };
  }, [onNext]);

  return (
    <div 
      // Exact Red Background matching the Dasara/DC poster
      className="w-full h-screen bg-[#c1272d] flex flex-col items-center justify-center overflow-hidden cursor-pointer relative" 
      onClick={onNext}
    >
      {/* Import ONLY the most aggressive splattered brush font */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Road+Rage&display=swap');`}
      </style>
      
      {/* Film grain / dirt texture to make the red background look exactly like the printed movie poster */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-60 pointer-events-none mix-blend-multiply z-10"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none mix-blend-overlay z-10"></div>

      <motion.div
        initial={{ scale: 0.7, opacity: 0, rotate: -3 }} 
        animate={
          zooming 
            ? { scale: 5, opacity: 0, rotate: -15, filter: 'blur(8px)' } 
            : { scale: 1, opacity: 1, rotate: -10, filter: 'blur(0px)' } // The "Cross" tilt
        }
        transition={{ 
          duration: zooming ? 1.5 : 2.5, 
          ease: "easeInOut" 
        }}
        className="flex flex-col items-center justify-center w-full z-20"
      >
        <h1 
          className="text-7xl md:text-8xl lg:text-[10rem] text-center whitespace-nowrap text-white"
          style={{
            fontFamily: "'Road Rage', cursive", // Strictly forcing the splattered font
            lineHeight: "1.1",
            textTransform: "uppercase",
            WebkitTextStroke: "1px white", // Adds extra thickness to the brush
            filter: "drop-shadow(0px 5px 10px rgba(0,0,0,0.5))"
          }}
        >
          WELCOME<br/>SUNANDHA <span className="drop-shadow-none text-5xl md:text-7xl align-middle">🌹</span>
        </h1>
      </motion.div>
    </div>
  );
}
