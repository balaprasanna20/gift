import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../config/data';
import { Heart } from 'lucide-react';

export default function FinalScreen() {
  const [showSecret, setShowSecret] = useState(false);

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 min-h-screen bg-brand-cream relative overflow-y-auto">
      
      <div className="w-full max-w-md mx-auto relative z-10 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img 
            src={birthdayConfig.heroImage} 
            alt="Allu" 
            className="w-48 h-48 object-cover rounded-full mx-auto mb-8 shadow-2xl border-4 border-white"
          />
          
          <h1 className="text-4xl font-serif text-rose-600 mb-8">{birthdayConfig.finalMessage.heading}</h1>
          
          <div className="space-y-6 text-gray-700 font-medium leading-relaxed px-4">
            <p>{birthdayConfig.finalMessage.p1}</p>
            <p>{birthdayConfig.finalMessage.p2}</p>
            <p className="text-rose-600">{birthdayConfig.finalMessage.p3}</p>
            <p>{birthdayConfig.finalMessage.p4}</p>
          </div>
          
          <div className="mt-16 text-sm text-gray-400 font-light flex flex-col items-center justify-center gap-2">
            <p>Made with ❤️, just for you.</p>
            <div 
              className="font-serif tracking-widest text-gray-600 mt-4 cursor-pointer hover:scale-105 transition-transform" 
              onClick={() => setShowSecret(true)}
            >
              NDLS 💙💛
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showSecret && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6 text-center"
            onClick={() => setShowSecret(false)}
          >
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white p-8 rounded-3xl max-w-sm w-full border border-blue-100"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-2xl font-serif text-blue-500 mb-4 flex items-center justify-center gap-2">
                You found my secret. 👀 💙💛
              </h3>
              
              <img src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800" className="w-full h-40 object-cover rounded-2xl mb-6 shadow-md" alt="secret" />
              
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">{birthdayConfig.easterEggMessage}</p>
              
              <div className="mt-8 font-serif tracking-widest text-blue-600 font-bold">
                NDLS 💙💛
              </div>
              
              <button onClick={() => setShowSecret(false)} className="mt-8 bg-gray-900 text-white px-6 py-3 rounded-full w-full font-medium">Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
