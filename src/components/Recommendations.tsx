import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface RecommendationsProps {
  onBack: () => void;
  productCost: number;
  term: number;
}

const Recommendations: React.FC<RecommendationsProps> = ({ onBack, productCost, term }) => {
  // Calculate loan details
  const interestRate = 0.15;
  const monthlyRate = interestRate / 12;
  const monthlyPayment = (productCost * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                        (Math.pow(1 + monthlyRate, term) - 1);
  const totalPayment = monthlyPayment * term;
  const totalInterest = totalPayment - productCost;

  // Calculate savings option
  const savingMonths = Math.ceil(productCost / 1000);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-xl">
          <div className="flex items-center mb-6">
            <button onClick={onBack} className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Here's Your Recommendations</h1>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Saving Option</h3>
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-200/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Saving</span>
                  <span className="font-semibold">{productCost.toLocaleString()} MWK</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">12 months</span>
                  <span className="font-semibold">0 MWK</span>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Interest</span>
                    <span className="text-sm text-gray-600">0 MWK</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-3">{term}-Month Loan Plan</h3>
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-200/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Product cost</span>
                  <span className="font-semibold">{productCost.toLocaleString()} MWK</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Monthly payment</span>
                  <span className="font-semibold">{monthlyPayment.toLocaleString()} MWK</span>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total interest</span>
                    <span className="font-semibold">{totalInterest.toLocaleString()} MWK</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;