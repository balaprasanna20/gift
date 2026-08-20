import React from 'react';

export default function AdminDashboard({ deliveryDetails, selectedGift, orderStatus, onStatusChange }) {
  if (!deliveryDetails || !selectedGift) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center justify-center">
        <h1 className="text-2xl mb-4 font-mono">Admin Dashboard</h1>
        <p className="text-gray-400">Waiting for Allu to select a gift and enter details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 font-mono">
      <h1 className="text-3xl font-bold mb-8 text-rose-400">🚨 NEW BIRTHDAY GIFT</h1>
      
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 space-y-4 mb-8">
        <div>
          <span className="text-gray-400">Gift:</span>
          <p className="text-xl font-bold">{selectedGift.name} (₹{selectedGift.price})</p>
        </div>
        <div>
          <span className="text-gray-400">Name:</span>
          <p className="text-lg">{deliveryDetails.name}</p>
        </div>
        <div>
          <span className="text-gray-400">Phone:</span>
          <p className="text-lg">{deliveryDetails.phone}</p>
        </div>
        <div>
          <span className="text-gray-400">Delivery Address:</span>
          <p className="text-lg">{deliveryDetails.address}</p>
          {deliveryDetails.landmark && <p className="text-sm text-gray-400">Landmark: {deliveryDetails.landmark}</p>}
        </div>
        <div>
          <span className="text-gray-400">Expected ETA:</span>
          <p className="text-lg">{selectedGift.eta}</p>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl mb-4 font-bold text-blue-400">Update Status</h2>
        <select 
          value={orderStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 p-4 rounded-lg text-white mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="pending">Gift Selected / Pending Order</option>
          <option value="packed">Packed with love</option>
          <option value="out_for_delivery">Out for Delivery</option>
          <option value="almost_there">Almost There...</option>
          <option value="delivered">Delivered!</option>
        </select>
        
        {orderStatus === 'pending' && (
          <button 
            className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-lg transition-colors"
            onClick={() => {
              alert("Order placed successfully on Blinkit/Zepto! Now updating status to Packed.");
              onStatusChange('packed');
            }}
          >
            I Have Placed the Real Order
          </button>
        )}
      </div>
    </div>
  );
}
