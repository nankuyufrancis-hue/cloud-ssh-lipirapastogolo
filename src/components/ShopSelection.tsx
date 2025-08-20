import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Gamepad2,
  Smartphone,
  Laptop,
  Car,
  Home,
  Shirt,
  Star,
  TrendingUp,
  Users,
  CheckCircle,
  ShoppingCart,
  Tv,
  BookOpen,
  Camera
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ---------------------------
// Data
// ---------------------------
const shops = [
  { id: 'game-store', name: 'Game Store', icon: Gamepad2, description: 'Gaming consoles, games, accessories', featured: true, rating: 4.8, products: 1250, discount: '20% OFF' },
  { id: 'tech-hub', name: 'Tech Hub', icon: Smartphone, description: 'Latest smartphones, tablets, gadgets', featured: true, rating: 4.9, products: 850, discount: '15% OFF' },
  { id: 'computer-world', name: 'Computer World', icon: Laptop, description: 'Laptops, desktops, accessories', featured: false, rating: 4.7, products: 620, discount: '10% OFF' },
  { id: 'auto-parts', name: 'Auto Parts Plus', icon: Car, description: 'Car parts, accessories, tools', featured: false, rating: 4.6, products: 2100, discount: '25% OFF' },
  { id: 'home-depot', name: 'Home Depot', icon: Home, description: 'Home improvement, furniture', featured: true, rating: 4.5, products: 3200, discount: '30% OFF' },
  { id: 'fashion-store', name: 'Fashion Store', icon: Shirt, description: 'Clothing, shoes, accessories', featured: false, rating: 4.4, products: 1800, discount: '40% OFF' },
  { id: 'electronics', name: 'ElectroMart', icon: Tv, description: 'TVs, Audio, Electronics', featured: true, rating: 4.7, products: 1400, discount: '35% OFF' },
  { id: 'books-media', name: 'BookBarn', icon: BookOpen, description: 'Books, magazines, learning', featured: false, rating: 4.3, products: 980, discount: '50% OFF' },
  { id: 'photo-world', name: 'Photo World', icon: Camera, description: 'Cameras, lenses, gear', featured: false, rating: 4.6, products: 470, discount: '18% OFF' },
];

const dummyProducts = [
  { id: 1, name: 'Wireless Headphones', price: 'MK 100,000', image: '/products/headphones.jpg' },
  { id: 2, name: 'Smartphone X20', price: 'Mk 499,000', image: '/products/phone.jpg' },
  { id: 3, name: '4K Gaming Monitor', price: 'MK 299,000', image: '/products/monitor.jpg' },
  { id: 4, name: 'Ergonomic Chair', price: 'MK1,390.000', image: '/products/chair.jpg' },
];

const testimonials = [
  '“I got my PS5 with zero upfront — smooth process!” – James, Mzuzu',
  '“Quick approval and friendly service.” – Thoko, Lilongwe',
  '“Unmatched discounts and instant loan!” – Lwazi, Blantyre',
];

// ---------------------------
// Component
// ---------------------------
const ShopSelection: React.FC<{ onNext: (shop: string) => void; onBack: () => void; }> = ({ onNext, onBack }) => {
  const [selectedShop, setSelectedShop] = useState('');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [productIndex, setProductIndex] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [introTab, setIntroTab] = useState(0);

  // Rotate testimonials
  useEffect(() => {
    const tInterval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(tInterval);
  }, []);

  // Rotate products
  useEffect(() => {
    if (selectedShop) {
      const pInterval = setInterval(() => {
        setProductIndex((prev) => (prev + 1) % dummyProducts.length);
      }, 3000);
      return () => clearInterval(pInterval);
    }
  }, [selectedShop]);

  const handleSubmit = () => {
    if (selectedShop) onNext(selectedShop);
  };

  const featuredShops = shops.filter((s) => s.featured);
  const otherShops = shops.filter((s) => !s.featured);

  return (
    <div className="min-h-screen p-4">
      {/* ---------------- Improved Intro Dialog ---------------- */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gradient-to-br from-purple-50 via-white to-blue-50 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Title */}
              <h2 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                Welcome to Lipila Patsogolo
              </h2>

              {/* Tab content */}
              <motion.div
                key={introTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-gray-700 text-center min-h-[120px] flex flex-col items-center justify-center px-4"
              >
                {introTab === 0 && (
                  <>
                    <img src="/icons/shop.svg" alt="Welcome" className="w-20 h-20 mb-4" />
                    <p className="text-lg">Shop now, pay later with flexible plans tailored for Malawi.</p>
                  </>
                )}
                {introTab === 1 && (
                  <>
                    <img src="/icons/steps.svg" alt="How It Works" className="w-20 h-20 mb-4" />
                    <p className="text-lg">1. Choose your store → 2. Get instant loan approval → 3. Enjoy your purchase.</p>
                  </>
                )}
                {introTab === 2 && (
                  <>
                    <img src="/icons/discount.svg" alt="Benefits" className="w-20 h-20 mb-4" />
                    <p className="text-lg font-semibold">Instant approval, no upfront payments, and massive discounts.</p>
                  </>
                )}
              </motion.div>

              {/* Progress Dots */}
              <div className="flex justify-center gap-2 mt-4 mb-6">
                {[0, 1, 2].map((dot) => (
                  <div
                    key={dot}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      introTab === dot ? 'bg-blue-500 scale-110' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* Buttons */}
              <div className="flex justify-center">
                {introTab === 2 ? (
                  <Button
                    onClick={() => setShowIntro(false)}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:scale-105 transition-transform"
                  >
                    Get Started
                  </Button>
                ) : (
                  <Button
                    onClick={() => setIntroTab((prev) => prev + 1)}
                    className="bg-blue-500 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:scale-105 transition-transform"
                  >
                    Next
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- Store Selection UI ---------------- */}
      {!showIntro && (
        <div className="max-w-6xl mx-auto">
          <div className="glass-morphism rounded-3xl p-8 border border-white/40 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-white/20">
                  <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <div>
                  <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                    Choose Your Store
                  </h1>
                  <p className="text-gray-600 mt-2">Shop now. Pay later with flexible loans & discounts.</p>
                </div>
              </div>
              <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center"><TrendingUp className="w-4 h-4 mr-1" />Trending</div>
                <div className="flex items-center"><Users className="w-4 h-4 mr-1" />50K+ Happy Users</div>
              </div>
            </div>

            {/* Why Shop With Us */}
            <motion.div
              className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 p-6 rounded-xl mb-8 text-lg font-bold text-gray-800 flex items-center justify-center gap-4 shadow-lg flex-wrap"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <CheckCircle className="text-green-600 w-6 h-6" /> Instant approval
              <CheckCircle className="text-green-600 w-6 h-6" /> No upfront payments
              <CheckCircle className="text-green-600 w-6 h-6" /> Up to 50% OFF!
            </motion.div>

            {/* Featured Shops */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {featuredShops.map((shop) => {
                const Icon = shop.icon;
                return (
                  <motion.button
                    key={shop.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedShop(shop.id)}
                    className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                      selectedShop === shop.id ? 'border-blue-500 bg-blue-50' : 'border-white/30 hover:border-blue-300'
                    }`}
                  >
                    {selectedShop === shop.id && (
                      <CheckCircle className="absolute top-4 left-4 w-5 h-5 text-green-600" />
                    )}
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      {shop.discount}
                    </div>
                    <Icon className="w-10 h-10 mx-auto mb-3 text-purple-600" />
                    <h3 className="font-bold text-xl text-gray-800 mb-2">{shop.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{shop.description}</p>
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center text-yellow-500"><Star className="w-4 h-4 mr-1" />{shop.rating}</div>
                      <span className="text-gray-500">{shop.products} products</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Other Shops */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
              {otherShops.map((shop) => {
                const Icon = shop.icon;
                return (
                  <button
                    key={shop.id}
                    onClick={() => setSelectedShop(shop.id)}
                    className={`relative p-4 rounded-xl border transition-all ${
                      selectedShop === shop.id ? 'border-blue-500 bg-blue-50' : 'border-white/30 hover:border-blue-300'
                    }`}
                  >
                    {selectedShop === shop.id && <CheckCircle className="absolute top-2 left-2 w-5 h-5 text-green-600" />}
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      {shop.discount}
                    </div>
                    <Icon className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{shop.name}</h3>
                    <p className="text-xs text-gray-600 mb-2">{shop.description}</p>
                    <div className="flex justify-between text-xs">
                      <div className="flex items-center text-yellow-500"><Star className="w-3 h-3 mr-1" />{shop.rating}</div>
                      <span className="text-gray-500">{shop.products}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Submit */}
            <Button
              onClick={handleSubmit}
              disabled={!selectedShop}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:scale-105"
            >
              {selectedShop ? 'Browse Products' : 'Select a Store First'} <ShoppingCart className="w-5 h-5" />
            </Button>

            {/* Animated Product Carousel */}
            <AnimatePresence>
              {selectedShop && (
                <motion.div
                  key="carousel"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-10"
                >
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Popular Products</h2>
                  <motion.div
                    key={productIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.6 }}
                    className="min-w-[200px] bg-white rounded-xl p-4 shadow hover:shadow-xl transition-all inline-block"
                  >
                    <img src={dummyProducts[productIndex].image} alt={dummyProducts[productIndex].name} className="w-full h-32 object-cover rounded mb-2" />
                    <h4 className="font-semibold text-gray-800">{dummyProducts[productIndex].name}</h4>
                    <p className="text-blue-600 font-bold">{dummyProducts[productIndex].price}</p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Animated Testimonials */}
            <div className="mt-10 border-t pt-6 text-sm text-gray-600 h-12">
              <motion.p
                key={testimonialIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                {testimonials[testimonialIndex]}
              </motion.p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopSelection;
