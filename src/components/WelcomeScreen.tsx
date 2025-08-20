import React, { useEffect, useState } from 'react';

interface WelcomeScreenProps {
  onComplete: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="text-center">
        <div className="mb-8 animate-bounce">
          <div className="w-24 h-24 mx-auto bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30 shadow-xl">
            <div className="text-white font-bold text-2xl">MK</div>
            <div className="absolute -top-2 -right-2 w-6 h-1 bg-white/60 rounded-full animate-pulse"></div>
            <div className="absolute -top-1 -right-1 w-4 h-1 bg-white/80 rounded-full animate-pulse delay-100"></div>
            <div className="absolute -top-3 -right-4 w-3 h-1 bg-white/40 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2 animate-fade-in">Lipila</h1>
        <h2 className="text-2xl text-white/80 animate-fade-in delay-300">Patsogolo</h2>
        <div className="mt-8 flex justify-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;