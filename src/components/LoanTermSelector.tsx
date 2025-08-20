import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, CreditCard, Clock } from 'lucide-react';

interface LoanTermSelectorProps {
  onNext: (term: number) => void;
  onBack: () => void;
  maxAmount: number;
  productCost: number;
}

const LoanTermSelector: React.FC<LoanTermSelectorProps> = ({ onNext, onBack, maxAmount, productCost }) => {
  const [term, setTerm] = useState([18]);
  const [displayMonthly, setDisplayMonthly] = useState(0);
  const [displayInterest, setDisplayInterest] = useState(0);

  const interestRate = 0.15; // 15% annual interest rate
  const monthlyRate = interestRate / 12;
  const loanAmount = Math.min(productCost, maxAmount);
  const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term[0])) /
    (Math.pow(1 + monthlyRate, term[0]) - 1);
  const totalPayment = monthlyPayment * term[0];
  const totalInterest = totalPayment - loanAmount;

  // Animate numbers on change for smoothness
  useEffect(() => {
    let frame: number;
    let startTime: number | null = null;
    const duration = 400;

    const animateValue = (start: number, end: number, setter: React.Dispatch<React.SetStateAction<number>>, timestamp?: number) => {
      if (!startTime) startTime = timestamp ?? performance.now();
      const progress = Math.min(((timestamp ?? performance.now()) - startTime) / duration, 1);
      const currentValue = start + (end - start) * progress;
      setter(currentValue);
      if (progress < 1) {
        frame = requestAnimationFrame((ts) => animateValue(start, end, setter, ts));
      }
    };

    frame = requestAnimationFrame((ts) => animateValue(displayMonthly, monthlyPayment, setDisplayMonthly, ts));
    return () => cancelAnimationFrame(frame);
  }, [monthlyPayment]);

  useEffect(() => {
    let frame: number;
    let startTime: number | null = null;
    const duration = 400;

    const animateValue = (start: number, end: number, setter: React.Dispatch<React.SetStateAction<number>>, timestamp?: number) => {
      if (!startTime) startTime = timestamp ?? performance.now();
      const progress = Math.min(((timestamp ?? performance.now()) - startTime) / duration, 1);
      const currentValue = start + (end - start) * progress;
      setter(currentValue);
      if (progress < 1) {
        frame = requestAnimationFrame((ts) => animateValue(start, end, setter, ts));
      }
    };

    frame = requestAnimationFrame((ts) => animateValue(displayInterest, totalInterest, setDisplayInterest, ts));
    return () => cancelAnimationFrame(frame);
  }, [totalInterest]);

  const handleSubmit = () => {
    onNext(term[0]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6 flex items-center justify-center">
      <div className="max-w-md w-full bg-white/75 backdrop-blur-lg rounded-3xl p-8 border border-white/40 shadow-xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="mr-4 p-2 rounded-full hover:bg-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-3xl font-extrabold text-gray-800 select-none">Choose your plan</h1>
        </div>

        {/* Purchase Amount */}
        <div className="bg-blue-100/80 rounded-xl p-6 mb-6 text-center shadow-inner">
          <p className="text-sm text-blue-800 mb-2 font-semibold tracking-wide uppercase">Purchase amount</p>
          <h2 className="text-5xl font-extrabold text-blue-900 tracking-tight">{productCost.toLocaleString()} MWK</h2>
        </div>

        {/* Payment Details */}
        <div className="bg-green-100/80 rounded-xl p-6 mb-10 space-y-6 shadow-inner">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 text-green-800 font-semibold text-lg">
              <CreditCard className="w-6 h-6 text-green-700" />
              <span>Monthly payment</span>
            </div>
            <span className="text-3xl font-extrabold text-green-900 select-none">
              {displayMonthly.toFixed(0)} MWK
            </span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 text-green-900 font-medium text-base">
              <Clock className="w-5 h-5 text-green-700" />
              <span>Total interest</span>
            </div>
            <span className="text-xl font-semibold text-green-900 select-none">
              {displayInterest.toFixed(0)} MWK
            </span>
          </div>
        </div>

        {/* Slider */}
        <div className="mb-12">
          <Slider
            value={term}
            onValueChange={setTerm}
            max={36}
            min={6}
            step={1}
            className="w-full"
            aria-label="Loan term in months"
          />
          <div className="flex justify-between text-gray-700 mt-3 select-none font-semibold tracking-wide">
            <span>6 months</span>
            <span className="text-lg text-gray-900">{term[0]} months</span>
            <span>36 months</span>
          </div>
        </div>

        {/* Continue Button */}
        <Button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-purple-700 to-blue-700 text-white py-4 rounded-3xl font-extrabold text-lg shadow-lg hover:scale-105 transform transition-transform"
          aria-label="Continue to next step"
        >
          CONTINUE
        </Button>
      </div>
    </div>
  );
};

export default LoanTermSelector;
