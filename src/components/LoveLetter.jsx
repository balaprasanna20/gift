import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoveLetter({ onClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Show the "Someone sent you a letter" prompt after 2 seconds
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-screen bg-[#1a0b14] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Import beautiful cursive font for the letter */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&display=swap');`}
      </style>

      {/* Romantic Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-900/20 via-[#1a0b14] to-[#1a0b14] pointer-events-none"></div>

      <AnimatePresence>
        {!isOpen ? (
          <motion.div 
            key="envelope"
            initial={{ y: -500, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0, scale: 0.5, y: 200 }}
            transition={{ type: "spring", bounce: 0.5, duration: 1.5 }}
            className="flex flex-col items-center z-10 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            {/* Pulsing Envelope Emoji/Icon */}
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-9xl mb-8 drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]"
            >
              💌
            </motion.div>
            
            {showPrompt && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-pink-200 font-serif text-xl md:text-2xl text-center italic"
              >
                Someone has sent you a letter with love... <br/>
                <span className="text-sm text-gray-400 mt-4 block animate-pulse">Tap to open</span>
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ scale: 0, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 1.2 }}
            className="z-20 w-[95%] max-w-2xl max-h-[90vh] bg-[#fdfbf7] p-6 md:p-12 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative flex flex-col"
            style={{
              backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
              boxShadow: "inset 0 0 50px rgba(0,0,0,0.1), 0 20px 50px rgba(0,0,0,0.5)"
            }}
          >
            {/* Close 'X' Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-pink-50 hover:bg-red-100 text-pink-500 hover:text-red-600 rounded-full flex items-center justify-center transition-all shadow-sm z-50 text-xl font-sans"
              title="Close Letter"
            >
              ✕
            </button>

            {/* Red Wax Seal aesthetic in top corner (hidden on mobile to make room for X) */}
            <div className="absolute top-4 right-16 w-12 h-12 bg-red-700 rounded-full opacity-80 blur-[1px] flex items-center justify-center text-red-900 font-bold shadow-inner z-10 hidden md:flex">
              ❤️
            </div>

            <div className="flex flex-col gap-6 h-full overflow-hidden" style={{ fontFamily: "'Caveat', cursive" }}>
              
              {/* Header - Fixed at top */}
              <div className="flex flex-col md:flex-row justify-between text-2xl md:text-3xl text-pink-700 border-b-2 border-pink-200 pb-4 shrink-0 mt-4 md:mt-0">
                <span className="font-semibold">From: Prasanna's Heart ❤️</span>
                <span className="font-semibold">To: Sunandha's Heart 💘</span>
              </div>

              {/* Body - Scrollable Area */}
              <div className="text-2xl md:text-3xl leading-relaxed text-gray-800 flex flex-col gap-4 overflow-y-auto pr-4 pb-8 custom-scrollbar">
                <p>So… enna di, ellame pudichirukaa? ❤️</p>
                <p>And yes… idhu ennaala mudinja oru small gift dhaan di, so konjam adjust panniko. 😂❤️</p>
                <p>Indha whole thing-um unakku gift kudukkanum nu mattum pannala…<br/>
                Unakku oru little smile varanum, konjam surprise aaganum, konjam happy aaganum… and neraya neraya enna pathi nee ninaikanum. ❤️</p>
                
                <p>I promise you…<br/>
                you’ll always be special to me, my darling. 💋</p>
                
                <p>Indha letter-kum, indha day-kum “The End” nu oru line irukkalam… aana namakku illa. ❤️</p>
                
                <p>Innum neraya memories create pannanum…<br/>
                innum neraya sanda podanum 😂<br/>
                innum neraya konjals… 🫶<br/>
                innum neraya happy-ah irukkanum. ❤️</p>
                
                <p>So today, just be happy, Ammu. ❤️</p>
                
                <p>Nee aasai pattadhu kandippa varum nu nenaikuren…<br/>
                illa na, innum konjam nerathula vandhudum. 😌❤️</p>
                
                <p>Enjoy your day, sweetheart. 💋</p>
                
                <p className="font-bold mt-2">HAPPY BIRTHDAY, MY SWEETHEART ❤️</p>
                
                <div className="mt-8 text-right pr-8">
                  <p>Yours Lovingly,</p>
                  <p className="text-3xl md:text-5xl font-bold text-pink-700 mt-2">Balkutty ❤️</p>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
