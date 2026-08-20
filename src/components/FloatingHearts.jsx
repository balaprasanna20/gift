import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingHearts() {
  const hearts = Array.from({ length: 40 });
  const emojis = ['💙', '💛'];
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((_, i) => {
        const left = Math.random() * 100;
        const size = Math.random() * 15 + 15; // Slightly larger for visibility
        const delay = Math.random() * 5;
        const duration = Math.random() * 4 + 4; // Faster for rain effect
        const emoji = emojis[i % 2]; // Alternate blue and yellow

        return (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: 0, opacity: 0 }}
            animate={{ 
              y: '-10vh',
              x: Math.sin(i) * 30, // gentle sway
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: duration + 4, // float slower like lanterns
              delay: delay,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]"
            style={{ left: `${left}%`, fontSize: size }}
          >
            {emoji}
          </motion.div>
        );
      })}
    </div>
  );
}
