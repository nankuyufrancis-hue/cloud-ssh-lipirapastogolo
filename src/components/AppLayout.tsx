import React, { useState } from 'react';
import WelcomeScreen from './WelcomeScreen';
import AuthScreen from './AuthScreen';
import LoanCalculatorApp from './LoanCalculatorApp';

type AppState = 'welcome' | 'auth' | 'app';

const AppLayout: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>('welcome');

  const handleWelcomeComplete = () => {
    setCurrentState('auth');
  };

  const handleAuth = () => {
    setCurrentState('app');
  };

  const handleBackToAuth = () => {
    setCurrentState('auth');
  };

  switch (currentState) {
    case 'welcome':
      return <WelcomeScreen onComplete={handleWelcomeComplete} />;
    case 'auth':
      return <AuthScreen onAuth={handleAuth} />;
    case 'app':
      return <LoanCalculatorApp onBack={handleBackToAuth} />;
    default:
      return <WelcomeScreen onComplete={handleWelcomeComplete} />;
  }
};

export default AppLayout;
