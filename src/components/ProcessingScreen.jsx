import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProcessingScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const messages = [
    "🎁 Gift selected ✓",
    "📍 Delivery details confirmed ✓",
    "🛒 Order being prepared ⏳",
    "❤️ Packed with love",
    "🛵 Getting ready to leave"
  ];

  useEffect(() => {
    if (step < messages.length) {
      const timer = setTimeout(() => setStep(s => s + 1), 1500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }
  }, [step, messages.length, onComplete]);

  return (
    <div className="flex-1 flex flex-col justify-center p-6 h-screen bg-brand-cream">
      <div className="max-w-sm mx-auto w-full">
        <h2 className="text-2xl font-light text-center mb-12">
          Almost there…<br/><span className="font-serif">I’m getting your surprise ready. ❤️</span>
        </h2>
        
        <div className="space-y-4">
          <AnimatePresence>
            {messages.slice(0, step).map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-4 rounded-xl shadow-sm text-gray-700 font-medium"
              >
                {msg}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="mt-12 flex justify-center">
          <div className="w-8 h-8 border-4 border-rose-300 border-t-rose-500 rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}
