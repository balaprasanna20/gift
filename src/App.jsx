import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig } from './config/data';
import LandingScreen from './components/LandingScreen';
import NetflixIntro from './components/NetflixIntro';
import CuteLogin from './components/CuteLogin';
import SuspenseCountdown from './components/SuspenseCountdown';
import CandleBlow from './components/CandleBlow';
import BirthdayReveal from './components/BirthdayReveal';
import PhotoScatter from './components/PhotoScatter';
import MemoryGallery from './components/MemoryGallery';
import VoiceMessage from './components/VoiceMessage';
import GiftSelection from './components/GiftSelection';
import GiftConfirmation from './components/GiftConfirmation';
import DeliveryForm from './components/DeliveryForm';
import ProcessingScreen from './components/ProcessingScreen';
import DeliveryTracking from './components/DeliveryTracking';
import LoveLetter from './components/LoveLetter';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedGift, setSelectedGift] = useState(null);
  const [deliveryDetails, setDeliveryDetails] = useState(null);
  const [orderStatus, setOrderStatus] = useState('pending');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Simple way to access admin page: add ?admin=true to the URL
    if (window.location.search.includes('admin=true')) {
      setIsAdmin(true);
    }
  }, []);

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  if (isAdmin) {
    return (
      <AdminDashboard 
        deliveryDetails={deliveryDetails} 
        selectedGift={selectedGift} 
        orderStatus={orderStatus}
        onStatusChange={setOrderStatus}
      />
    );
  }

  const steps = [
    <NetflixIntro onNext={nextStep} />,
    <CuteLogin onNext={nextStep} />,
    <LandingScreen onNext={nextStep} />,
    <SuspenseCountdown onNext={nextStep} />,
    <CandleBlow onNext={nextStep} />,
    <BirthdayReveal onNext={nextStep} />,
    <PhotoScatter onNext={nextStep} />,
    <GiftSelection onSelect={(gift) => { setSelectedGift(gift); nextStep(); }} />,
    <GiftConfirmation selectedGift={selectedGift || {}} onNext={nextStep} />,
    <DeliveryForm onSubmit={(details) => { setDeliveryDetails(details); nextStep(); }} selectedGift={selectedGift} />,
    <ProcessingScreen onComplete={nextStep} />,
    <DeliveryTracking orderStatus={orderStatus} onStatusChange={setOrderStatus} onNext={nextStep} selectedGift={selectedGift} />,
    <LoveLetter onClose={() => {
      setOrderStatus('delivered'); // Prevents auto-advancing again
      prevStep();
    }} />
  ];

  return (
    <div className="min-h-screen bg-brand-cream text-gray-800 font-sans overflow-hidden relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="h-full min-h-screen flex flex-col"
        >
          {steps[currentStep]}
        </motion.div>
      </AnimatePresence>
      
      {/* Hidden button to switch to admin without changing URL if needed for testing */}
      <button 
        onClick={() => setIsAdmin(true)} 
        className="fixed bottom-2 right-2 opacity-0 w-8 h-8 z-50"
        title="Admin"
      />
    </div>
  );
}

export default App;
