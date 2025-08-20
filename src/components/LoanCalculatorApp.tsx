import React, { useState } from 'react';
import ShopSelection from './ShopSelection';
import ProductCatalog from './ProductCatalog';
import LoanApplication from './LoanApplication';
import ApplicationSuccess from './ApplicationSuccess';
import CategorySelection from './CategorySelection';
import AffordabilityCheck from './AffordabilityCheck';
import LoanTermSelector from './LoanTermSelector';
import LoanDetails from './LoanDetails';
import Recommendations from './Recommendations';
import UserProfile from './UserProfile';
import AnimatedBackground from './AnimatedBackground';

interface LoanCalculatorAppProps {
  onBack: () => void;
}

type Step = 'shops' | 'catalog' | 'category' | 'affordability' | 'term' | 'details' | 'recommendations' | 'application' | 'success' | 'profile';
interface LoanData {
  category: string;
  income: number;
  expenses: number;
  productCost: number;
  term: number;
  shop?: string;
  product?: any;
}

const LoanCalculatorApp: React.FC<LoanCalculatorAppProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState<Step>('shops');
  const [loanData, setLoanData] = useState<Partial<LoanData>>({});
  
  const handleShopNext = (shop: string) => {
    setLoanData(prev => ({ ...prev, shop }));
    setCurrentStep('catalog');
  };

  const handleProductNext = (product: any) => {
    setLoanData(prev => ({ ...prev, product, productCost: product.price }));
    setCurrentStep('affordability');
  };

  const handleAffordabilityNext = (data: { income: number; expenses: number; productCost: number }) => {
    setLoanData(prev => ({ ...prev, ...data }));
    setCurrentStep('term');
  };

  const handleTermNext = (term: number) => {
    setLoanData(prev => ({ ...prev, term }));
    setCurrentStep('application');
  };

  const handleApplicationNext = () => {
    setCurrentStep('success');
  };

  const handleDetailsNext = () => {
    setCurrentStep('recommendations');
  };

  const handleProfileOpen = () => {
    setCurrentStep('profile');
  };

  const handleBack = () => {
    switch (currentStep) {
      case 'shops':
        onBack();
        break;
      case 'catalog':
        setCurrentStep('shops');
        break;
      case 'affordability':
        setCurrentStep('catalog');
        break;
      case 'term':
        setCurrentStep('affordability');
        break;
      case 'application':
        setCurrentStep('term');
        break;
      case 'details':
        setCurrentStep('application');
        break;
      case 'recommendations':
        setCurrentStep('details');
        break;
      case 'profile':
        setCurrentStep('shops');
        break;
    }
  };

  const maxLoanAmount = Math.min(8000, (loanData.income || 0) - (loanData.expenses || 0)) * 6;

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      {(() => {
        switch (currentStep) {
          case 'shops':
            return <ShopSelection onNext={handleShopNext} onBack={handleBack} />;
          case 'catalog':
            return <ProductCatalog shop={loanData.shop || ''} onNext={handleProductNext} onBack={handleBack} />;
          case 'affordability':
            return <AffordabilityCheck onNext={handleAffordabilityNext} onBack={handleBack} productCost={loanData.productCost} />;
          case 'term':
            return <LoanTermSelector onNext={handleTermNext} onBack={handleBack} maxAmount={maxLoanAmount} productCost={loanData.productCost || 0} />;
          case 'application':
            return <LoanApplication product={loanData.product} loanTerm={loanData.term || 12} onNext={handleApplicationNext} onBack={handleBack} />;
          case 'success':
            return <ApplicationSuccess onBack={onBack} productName={loanData.product?.name || ''} loanAmount={loanData.productCost || 0} />;
          case 'details':
            return <LoanDetails onNext={handleDetailsNext} onBack={handleBack} productCost={loanData.productCost || 0} term={loanData.term || 12} />;
          case 'recommendations':
            return <Recommendations onBack={handleBack} productCost={loanData.productCost || 0} term={loanData.term || 12} />;
          case 'profile':
            return <UserProfile onBack={handleBack} />;
          default:
            return <ShopSelection onNext={handleShopNext} onBack={handleBack} />;
        }
      })()}
    </div>
  );
};

export default LoanCalculatorApp;