import React, { useState, useEffect } from 'react';
import { MapPin, Package, Bike, Mail, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DeliveryTracking({ orderStatus, onStatusChange, onNext, selectedGift }) {
  const [showNotification, setShowNotification] = useState(false);
  
  useEffect(() => {
    // Show the letter notification after 3 seconds instead of automatically jumping
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const statuses = [
    { id: 'pending', label: 'Order Confirmed', time: 'Just now' },
    { id: 'packed', label: 'Packed with Love', time: 'Processing...' },
    { id: 'out_for_delivery', label: 'Out for Delivery', time: 'ETA: 15 mins' },
    { id: 'almost_there', label: 'Almost There...', time: 'ETA: 2 mins' }
  ];

  const getStatusIndex = () => {
    return statuses.findIndex(s => s.id === orderStatus);
  };

  return (
    <div className="flex-1 flex flex-col p-0 h-screen bg-brand-cream relative">
      <div className="h-2/5 bg-gray-200 relative overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cartographer.png")' }}></div>
        
        {/* Animated Rider */}
        <motion.div 
          className="absolute top-1/2 left-4 text-rose-600 z-10"
          animate={{ 
            x: getStatusIndex() >= 2 ? [0, 100, 200] : 0, 
            y: getStatusIndex() >= 2 ? [0, -20, 10] : 0 
          }}
          transition={{ duration: 5, ease: "linear", repeat: Infinity }}
        >
          <Bike size={48} />
        </motion.div>
        
        {/* Destination Marker */}
        <div className="absolute top-1/3 right-12 text-rose-500">
          <MapPin size={32} fill="currentColor" />
        </div>
      </div>
      
      <div className="bg-white flex-1 rounded-t-3xl -mt-6 p-6 z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] overflow-y-auto">
        <h2 className="text-2xl font-serif text-gray-800 mb-6 text-center">Your surprise is on the way ❤️</h2>
        
        {selectedGift && (
          <div className="bg-rose-50 p-4 rounded-xl mb-6 flex items-center gap-4">
            <img src={selectedGift.image} className="w-16 h-16 object-cover rounded-lg" alt={selectedGift.name} />
            <div>
              <p className="font-medium text-gray-800">{selectedGift.name}</p>
              <p className="text-xs text-rose-500 italic">{selectedGift.message}</p>
            </div>
          </div>
        )}
        
        <div className="space-y-6 relative ml-4">
          <div className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-gray-200"></div>
          
          {statuses.map((status, i) => {
            const isActive = i <= getStatusIndex();
            const isCurrent = i === getStatusIndex();
            
            return (
              <div key={status.id} className="relative flex items-center gap-6">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${isActive ? 'bg-rose-500' : 'bg-gray-200'}`}>
                  {isActive && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                <div>
                  <h3 className={`font-medium ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>{status.label}</h3>
                  {isActive && <p className="text-sm text-gray-500">{status.time}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Letter Notification Popup */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-4 right-4 z-[100]"
          >
            <div 
              onClick={onNext}
              className="bg-white rounded-2xl shadow-2xl p-4 border-2 border-rose-200 flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-transform"
            >
              <div className="bg-rose-100 p-3 rounded-full animate-bounce">
                <Mail className="text-rose-600" size={24} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">New Secret Message 💌</h4>
                <p className="text-sm text-gray-600 font-medium mt-1">Someone sent you a letter! Tap to read.</p>
              </div>
              <ChevronRight className="text-gray-400" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
