import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

export default function CuteLogin({ onNext }) {
  const [name, setName] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [buttonText, setButtonText] = useState('Unlock');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normalize string by removing spaces and making lowercase
    const normalizedInput = name.trim().toLowerCase().replace(/\s+/g, '');
    
    const hasILoveYou = normalizedInput.includes('iloveyou') || normalizedInput.includes('loveyou');
    const hasName = normalizedInput.includes('bala') || normalizedInput.includes('prasanna');

    if (hasILoveYou && !hasName) {
      // Step 1: They only said I love you
      setError(true);
      setButtonText('Just "I love you"? Who? 🤨❤️');
      setTimeout(() => {
        setError(false);
        setButtonText('Unlock');
      }, 3000);
    } else if (hasILoveYou && hasName) {
      // Step 2: They said I love you with the name!
      setButtonText('I love you too, Sunandha ❤️');
      setTimeout(() => {
        setSuccess(true);
        setTimeout(() => {
          onNext();
        }, 3500);
      }, 1500);
    } else {
      // Wrong completely
      setError(true);
      setButtonText('Hint: 3 Magic Words + My Name 😜');
      setTimeout(() => {
        setError(false);
        setButtonText('Unlock');
      }, 2000);
    }
  };

  return (
    <div className="w-full h-screen bg-[#0a0508] flex items-center justify-center relative overflow-hidden">
      {/* Soft romantic background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-900/10 via-[#0a0508] to-[#0a0508]"></div>

      {success && <Confetti recycle={false} numberOfPieces={400} colors={['#FF69B4', '#FF1493', '#FFF', '#FFD700']} />}

      <AnimatePresence mode="wait">
        {!success ? (
          <motion.div
            key="login-form"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ duration: 0.6 }}
            className="z-10 bg-white/[0.03] backdrop-blur-2xl p-8 md:p-12 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-md w-[90%] text-center"
          >
            <h2 className="text-2xl md:text-3xl font-serif text-pink-200 mb-4 drop-shadow-lg">
              Security Check 🔒
            </h2>
            <p className="text-gray-400 mb-8 italic text-sm md:text-base font-light">
              Type <span className="text-pink-300 font-medium">"I love you"</span> to unlock the surprise...
            </p>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <motion.input
                animate={error ? { x: [-10, 10, -10, 10, 0], borderColor: ['#ef4444', '#ef4444'] } : {}}
                transition={{ duration: 0.4 }}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name..."
                className="w-full px-6 py-4 bg-black/40 border border-white/20 rounded-full text-pink-100 text-center font-medium focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all placeholder-gray-600 shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]"
              />
              <button 
                type="submit"
                className={`w-full py-4 bg-gradient-to-r ${error ? 'from-red-600 to-rose-500' : success || buttonText !== 'Unlock' ? 'from-rose-500 to-pink-500' : 'from-pink-600 to-rose-500'} hover:from-pink-500 hover:to-rose-400 text-white rounded-full font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(219,39,119,0.4)] hover:shadow-[0_0_30px_rgba(219,39,119,0.6)] transition-all duration-300 hover:scale-105`}
              >
                {buttonText}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ type: "spring", bounce: 0.5, duration: 1 }}
            className="z-10 text-center flex flex-col items-center justify-center"
          >
            <motion.div 
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 bg-pink-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(236,72,153,0.5)]"
            >
              <span className="text-4xl">🔓</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-serif text-pink-200 mb-4 drop-shadow-[0_0_20px_rgba(244,114,182,0.6)]">
              Access Granted ✨
            </h1>
            <p className="text-xl text-gray-300 italic animate-pulse">Get ready...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
