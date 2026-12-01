import React, { useState, useEffect } from 'react';

export default function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState('spark'); // spark -> burst -> open

  useEffect(() => {
    // 1. Spark falls for 1.5s, then burst happens
    const sparkTimer = setTimeout(() => {
      setPhase('burst');
    }, 1500);

    // 2. Burst finishes, door opens
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 2300); // 800ms after burst starts

    // 3. Doors fully open, unmount
    const endTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(sparkTimer);
      clearTimeout(openTimer);
      clearTimeout(endTimer);
    };
  }, [onComplete]);

  // Prevent rendering if completely done, though the parent should unmount it.
  if (phase === 'done') return null;

  return (
    <div className={`fixed inset-0 z-[9999] flex pointer-events-none overflow-hidden ${phase === 'open' ? 'opacity-0 transition-opacity duration-[1500ms] delay-[500ms]' : ''}`}>
      
      {/* Left Door */}
      <div 
        className="w-1/2 h-full bg-navy relative transition-transform duration-[1500ms] ease-in-out shadow-[10px_0_30px_rgba(0,0,0,0.5)] z-10"
        style={{ transform: phase === 'open' ? 'translateX(-100%)' : 'translateX(0)' }}
      >
        <div className="absolute right-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-yellow/50 to-transparent"></div>
      </div>
      
      {/* Right Door */}
      <div 
        className="w-1/2 h-full bg-navy relative transition-transform duration-[1500ms] ease-in-out shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-10"
        style={{ transform: phase === 'open' ? 'translateX(100%)' : 'translateX(0)' }}
      >
        <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-yellow/50 to-transparent"></div>
      </div>

      {/* Cracker Container */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center transition-all duration-500 ${phase === 'open' ? 'opacity-0 scale-150' : 'opacity-100'}`}>
        
        {/* Initial Cracker Image */}
        {phase === 'spark' && (
          <img 
            src="/images/crackers1.png" 
            alt="Cracker Ready" 
            className="w-48 md:w-64 h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform animate-pulse rounded-xl"
          />
        )}

        {/* Burst Cracker Image */}
        {phase === 'burst' && (
          <img 
            src="/images/crackers2.png" 
            alt="Cracker Burst" 
            className="w-64 md:w-96 max-w-none h-auto object-contain rounded-xl mix-blend-screen"
          />
        )}

      </div>
    </div>
  );
}
