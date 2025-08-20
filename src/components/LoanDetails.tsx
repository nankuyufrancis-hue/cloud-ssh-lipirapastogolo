import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface LoanDetailsProps {
  onNext: () => void;
  onBack: () => void;
  productCost: number;
  term: number;
}

const LoanDetails: React.FC<LoanDetailsProps> = ({ onNext, onBack, productCost, term }) => {
  // Calculate loan details with proper logic
  const interestRate = 0.15; // 15% annual interest rate
  const monthlyRate = interestRate / 12;
  const monthlyPayment = (productCost * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                        (Math.pow(1 + monthlyRate, term) - 1);
  const totalPayment = monthlyPayment * term;
  const totalInterest = totalPayment - productCost;

  const handleSubmit = () => {
    onNext();
  };

  // Calculate savings recommendation
  const savingMonths = Math.ceil(productCost / 1000); // Assume 1000 MWK monthly savings
  const savingInterest = totalInterest;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-xl">
          <div className="flex items-center mb-6">
            <button onClick={onBack} className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Loan Details</h1>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Product cost</span>
              <span className="font-semibold">{productCost.toLocaleString()} MWK</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Monthly payment</span>
              <span className="font-semibold text-2xl">{monthlyPayment.toFixed(0)} MWK</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total repayment</span>
              <span className="font-semibold">{totalPayment.toFixed(0)} MWK</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total interest</span>
              <span className="font-semibold">{totalInterest.toFixed(0)} MWK</span>
            </div>
          </div>

          <div className="bg-blue-50/50 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-blue-200/30">
            <p className="text-sm text-gray-700">
              Consider saving for {savingMonths} months instead, and you would save{' '}
              <span className="font-semibold">{savingInterest.toFixed(0)} MWK</span> in interest.
            </p>
          </div>

          <Button 
            onClick={handleSubmit} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
          >
            CONTINUE
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoanDetails;