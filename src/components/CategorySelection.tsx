import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShoppingBag, Smartphone, Laptop, Car, Home, Heart, Gamepad2, Shirt } from 'lucide-react';

interface CategorySelectionProps {
  onNext: (category: string, productCost: number) => void;
  onBack: () => void;
}

const categories = [
  { id: 'electronics', name: 'Electronics', icon: Smartphone, range: '500 - 50,000 MWK' },
  { id: 'computers', name: 'Computers & Laptops', icon: Laptop, range: '15,000 - 200,000 MWK' },
  { id: 'automotive', name: 'Automotive', icon: Car, range: '5,000 - 500,000 MWK' },
  { id: 'home', name: 'Home & Garden', icon: Home, range: '1,000 - 100,000 MWK' },
  { id: 'health', name: 'Health & Beauty', icon: Heart, range: '500 - 25,000 MWK' },
  { id: 'gaming', name: 'Gaming', icon: Gamepad2, range: '2,000 - 75,000 MWK' },
  { id: 'fashion', name: 'Fashion', icon: Shirt, range: '1,000 - 50,000 MWK' },
  { id: 'general', name: 'General Shopping', icon: ShoppingBag, range: '500 - 100,000 MWK' }
];

const CategorySelection: React.FC<CategorySelectionProps> = ({ onNext, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCustomAmount('');
  };

  const handleSubmit = () => {
    if (selectedCategory && customAmount) {
      onNext(selectedCategory, parseFloat(customAmount));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-xl">
          <div className="flex items-center mb-6">
            <button onClick={onBack} className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">What are you shopping for?</h1>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedCategory === category.id
                      ? 'border-blue-500 bg-blue-50/80'
                      : 'border-gray-200 bg-white/50 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-8 h-8 mx-auto mb-2 text-gray-700" />
                  <h3 className="font-semibold text-sm text-gray-800">{category.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">{category.range}</p>
                </button>
              );
            })}
          </div>

          {selectedCategory && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter the amount you need (MWK)
              </label>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="e.g., 25000"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}

          <Button 
            onClick={handleSubmit}
            disabled={!selectedCategory || !customAmount}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-xl"
          >
            CONTINUE
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CategorySelection;