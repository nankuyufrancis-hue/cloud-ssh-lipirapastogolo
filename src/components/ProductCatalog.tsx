import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShoppingCart, Star, Heart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  description: string;
  inStock: boolean;
}

interface ProductCatalogProps {
  shop: string;
  onNext: (product: Product) => void;
  onBack: () => void;
}

const productsByShop: Record<string, Product[]> = {
  'game-store': [
    { id: '1', name: 'PlayStation 5', price: 450000, image: '🎮', rating: 4.8, reviews: 1250, category: 'Console', description: 'Latest gaming console with 4K graphics', inStock: true },
    { id: '2', name: 'Xbox Series X', price: 420000, image: '🎯', rating: 4.7, reviews: 890, category: 'Console', description: 'Powerful gaming console', inStock: true },
    { id: '3', name: 'Nintendo Switch', price: 280000, image: '🕹️', rating: 4.9, reviews: 2100, category: 'Console', description: 'Portable gaming console', inStock: false },
    { id: '4', name: 'Gaming Headset', price: 85000, image: '🎧', rating: 4.5, reviews: 650, category: 'Accessory', description: 'High-quality gaming headset', inStock: true },
    { id: '5', name: 'Mechanical Keyboard', price: 120000, image: '⌨️', rating: 4.6, reviews: 420, category: 'Accessory', description: 'RGB mechanical keyboard', inStock: true },
    { id: '6', name: 'Gaming Mouse', price: 65000, image: '🖱️', rating: 4.4, reviews: 380, category: 'Accessory', description: 'High precision gaming mouse', inStock: true }
  ],
  'tech-hub': [
    { id: '7', name: 'iPhone 15 Pro', price: 850000, image: '📱', rating: 4.8, reviews: 3200, category: 'Phone', description: 'Latest iPhone with titanium design', inStock: true },
    { id: '8', name: 'Samsung Galaxy S24', price: 720000, image: '📲', rating: 4.7, reviews: 2100, category: 'Phone', description: 'Flagship Android phone', inStock: true },
    { id: '9', name: 'iPad Pro', price: 650000, image: '📱', rating: 4.9, reviews: 1800, category: 'Tablet', description: 'Professional tablet for work', inStock: true },
    { id: '10', name: 'AirPods Pro', price: 180000, image: '🎧', rating: 4.6, reviews: 4500, category: 'Audio', description: 'Wireless noise-canceling earbuds', inStock: false }
  ]
};

const ProductCatalog: React.FC<ProductCatalogProps> = ({ shop, onNext, onBack }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  
  const products = productsByShop[shop] || [];
  const shopName = shop.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleProductSelect = (product: Product) => {
    if (product.inStock) {
      setSelectedProduct(product);
    }
  };

  const handleProceed = () => {
    if (selectedProduct) {
      onNext(selectedProduct);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <button onClick={onBack} className="mr-4">
                <ArrowLeft className="w-6 h-6 text-gray-700" />
              </button>
              <h1 className="text-3xl font-bold text-gray-800">{shopName}</h1>
            </div>
            <div className="text-sm text-gray-600">
              {products.length} products available
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {products.map((product) => (
              <div
                key={product.id}
                className={`bg-white/60 rounded-2xl p-4 border transition-all cursor-pointer ${
                  selectedProduct?.id === product.id
                    ? 'border-blue-500 shadow-lg transform scale-105'
                    : product.inStock 
                      ? 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                      : 'border-gray-200 opacity-60'
                } ${!product.inStock ? 'cursor-not-allowed' : ''}`}
                onClick={() => handleProductSelect(product)}
              >
                <div className="relative">
                  <div className="text-6xl text-center mb-4">{product.image}</div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(product.id);
                    }}
                    className="absolute top-2 right-2"
                  >
                    <Heart 
                      className={`w-5 h-5 ${
                        favorites.has(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'
                      }`} 
                    />
                  </button>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-gray-900/50 rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold">Out of Stock</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.description}</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium ml-1">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">
                      {product.price.toLocaleString()} MWK
                    </span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedProduct && (
            <div className="bg-blue-50/80 rounded-xl p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-2">Selected Product:</h3>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium">{selectedProduct.name}</span>
                  <span className="text-blue-600 font-bold ml-4">
                    {selectedProduct.price.toLocaleString()} MWK
                  </span>
                </div>
                <ShoppingCart className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          )}

          <Button 
            onClick={handleProceed}
            disabled={!selectedProduct}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold"
          >
            PROCEED WITH LOAN APPLICATION
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;