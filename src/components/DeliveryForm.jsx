import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function DeliveryForm({ onSubmit, selectedGift }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    landmark: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Web3Forms Integration
    try {
      // ⚠️ IMPORTANT: Paste your Web3Forms access key below
      const ACCESS_KEY = "3420ba93-8792-4905-9c1b-448c5a468766"; 
      
      if (ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            subject: "🎁 New Birthday Surprise Order!",
            from_name: "Birthday App",
            "Selected Gift": selectedGift?.name || 'Unknown',
            "Girlfriend Name": formData.name,
            "Phone Number": formData.phone,
            "Delivery Address": formData.address,
            "Landmark": formData.landmark
          }),
        });
        
        const result = await response.json();
        if (!result.success) {
          alert("Email Sending Failed! Reason: " + result.message);
          console.error("Web3Forms Error:", result);
        }
      } else {
        console.warn("Web3Forms access key is missing! The email was not sent.");
      }
    } catch (error) {
      console.error("Failed to send email:", error);
    } finally {
      // Always proceed to next screen so her experience isn't interrupted
      setIsSubmitting(false);
      onSubmit(formData);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 h-screen overflow-y-auto bg-brand-cream">
      <div className="text-center mt-8 mb-8">
        <h2 className="text-3xl font-serif text-gray-800 mb-2">Time to deliver your happiness! 🚚💝</h2>
        <p className="text-gray-500 font-medium">Fill in the details below, and wait for the magic to arrive ✨</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" 
          placeholder="Name"
          required
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
          className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
        <input 
          type="tel" 
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={e => setFormData({...formData, phone: e.target.value})}
          className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
        <textarea 
          placeholder="Delivery Address (House, Apartment, Area)"
          required
          rows={3}
          value={formData.address}
          onChange={e => setFormData({...formData, address: e.target.value})}
          className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
        <input 
          type="text" 
          placeholder="Landmark (optional)"
          value={formData.landmark}
          onChange={e => setFormData({...formData, landmark: e.target.value})}
          className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
        
        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gray-900 text-white py-4 rounded-xl font-medium mt-4 shadow-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={20} /> Sending...
            </>
          ) : (
            "Confirm My Surprise ❤️"
          )}
        </button>
      </form>

      <p className="text-center text-xs text-gray-400 mt-6">
        Your details are only used to send your birthday surprise.
      </p>
    </div>
  );
}
