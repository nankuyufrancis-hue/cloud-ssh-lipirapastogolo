import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100" />
      
      {/* Animated Patterns */}
      <div className="absolute inset-0">
        {/* Floating Circles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-r from-purple-200/20 to-blue-200/20 animate-float`}
            style={{
              width: `${Math.random() * 200 + 50}px`,
              height: `${Math.random() * 200 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${6 + i}s`
            }}
          />
        ))}
        
        {/* Geometric Patterns */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-purple-200/30 rotate-45 animate-pulse-slow" />
        <div className="absolute bottom-32 right-32 w-24 h-24 border-2 border-blue-200/40 rounded-full animate-float" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-indigo-200/20 to-purple-200/20 rotate-12 animate-pulse-slow" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-12 gap-4 h-full">
            {[...Array(144)].map((_, i) => (
              <div key={i} className="border border-gray-300" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedBackground;