import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';

interface AffordabilityCheckProps {
  onNext: (data: { income: number; expenses: number; productCost: number }) => void;
  onBack: () => void;
  productCost?: number;
}

const AffordabilityCheck: React.FC<AffordabilityCheckProps> = ({ onNext, onBack, productCost: initialProductCost }) => {
  const [income, setIncome] = useState('3000');
  const [expenses, setExpenses] = useState('2000');
  const [productCost, setProductCost] = useState(initialProductCost?.toString() || '7999');

  // Validation state
  const [errors, setErrors] = useState<{ income?: string; expenses?: string; productCost?: string }>({});

  // Validate inputs on every change
  useEffect(() => {
    const newErrors: typeof errors = {};

    if (!income || Number.isNaN(Number(income)) || Number(income) <= 0) {
      newErrors.income = 'Please enter a valid positive income amount.';
    }
    if (!expenses || Number.isNaN(Number(expenses)) || Number(expenses) < 0) {
      newErrors.expenses = 'Please enter a valid non-negative expenses amount.';
    }
    if (!productCost || Number.isNaN(Number(productCost)) || Number(productCost) <= 0) {
      newErrors.productCost = 'Please enter a valid positive product cost.';
    }

    setErrors(newErrors);
  }, [income, expenses, productCost]);

  const isFormValid = Object.keys(errors).length === 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    onNext({
      income: parseFloat(income),
      expenses: parseFloat(expenses),
      productCost: parseFloat(productCost),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex items-center justify-center">
      <div className="max-w-md w-full bg-white/75 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="mr-4 p-2 rounded-full hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-3xl font-extrabold text-gray-800 select-none">Check Affordability</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          {/* Monthly Income */}
          <div>
            <label htmlFor="income" className="block text-md font-semibold text-gray-700 mb-3">
              Monthly income
            </label>
            <Input
              id="income"
              type="number"
              inputMode="decimal"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              aria-describedby={errors.income ? 'income-error' : undefined}
              aria-invalid={!!errors.income}
              className={`bg-white/60 border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition ${
                errors.income ? 'border-red-500' : ''
              }`}
              min={0}
              required
            />
            {errors.income && (
              <p id="income-error" role="alert" className="mt-1 text-red-600 text-sm font-medium">
                {errors.income}
              </p>
            )}
          </div>

          {/* Monthly Expenses */}
          <div>
            <label htmlFor="expenses" className="block text-md font-semibold text-gray-700 mb-3">
              Monthly expenses
            </label>
            <Input
              id="expenses"
              type="number"
              inputMode="decimal"
              value={expenses}
              onChange={(e) => setExpenses(e.target.value)}
              aria-describedby={errors.expenses ? 'expenses-error' : undefined}
              aria-invalid={!!errors.expenses}
              className={`bg-white/60 border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition ${
                errors.expenses ? 'border-red-500' : ''
              }`}
              min={0}
              required
            />
            {errors.expenses && (
              <p id="expenses-error" role="alert" className="mt-1 text-red-600 text-sm font-medium">
                {errors.expenses}
              </p>
            )}
          </div>

          {/* Product Cost */}
          <div>
            <label htmlFor="productCost" className="block text-md font-semibold text-gray-700 mb-3">
              Product cost
            </label>
            <Input
              id="productCost"
              type="number"
              inputMode="decimal"
              value={productCost}
              onChange={(e) => setProductCost(e.target.value)}
              aria-describedby={errors.productCost ? 'productCost-error' : undefined}
              aria-invalid={!!errors.productCost}
              className={`bg-white/60 border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition ${
                errors.productCost ? 'border-red-500' : ''
              }`}
              min={0}
              required
            />
            {errors.productCost && (
              <p id="productCost-error" role="alert" className="mt-1 text-red-600 text-sm font-medium">
                {errors.productCost}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={!isFormValid}
            className={`w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400 ${
              !isFormValid ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''
            }`}
            aria-disabled={!isFormValid}
          >
            CHECK
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AffordabilityCheck;
