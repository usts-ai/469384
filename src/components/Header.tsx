import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, Menu, X, MapPin, User, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    'Électronique',
    'Mode',
    'Maison & Jardin',
    'Sports',
    'Beauté',
    'Alimentation',
    'Livres',
    'Jouets'
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              LocalMarket
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Rechercher des produits, marques et plus..."
                className="w-full px-6 py-3 pr-12 rounded-full border-2 border-gray-200 focus:border-[#E60023] focus:outline-none transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white p-2 rounded-full"
              >
                <Search size={20} />
              </motion.button>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex items-center space-x-2 text-gray-700 hover:text-[#E60023] transition-colors"
            >
              <MapPin size={24} />
              <span className="text-sm font-medium">Localisation</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              className="flex items-center space-x-2 text-gray-700 hover:text-[#E60023] transition-colors"
            >
              <Heart size={24} />
              <span className="text-sm font-medium">Favoris</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              className="flex items-center space-x-2 text-gray-700 hover:text-[#E60023] transition-colors"
            >
              <User size={24} />
              <span className="text-sm font-medium">Compte</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex items-center space-x-2 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white px-4 py-2 rounded-full"
            >
              <ShoppingCart size={24} />
              <span className="text-sm font-medium">Panier</span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-[#4CAF50] text-white text-xs w-6 h-6 rounded-full flex items-center justify-center"
              >
                3
              </motion.span>
            </motion.button>
          </div>

          <div className="lg:hidden flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-700"
            >
              <Search size={24} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative text-gray-700"
            >
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-[#E60023] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden pb-4"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full px-4 py-3 pr-12 rounded-full border-2 border-gray-200 focus:border-[#E60023] focus:outline-none"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#E60023] text-white p-2 rounded-full">
                  <Search size={20} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="hidden lg:flex items-center justify-center space-x-6 py-3 border-t border-gray-100">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, color: '#E60023' }}
              className="text-sm font-medium text-gray-700 hover:text-[#E60023] transition-colors"
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 top-20 bg-white z-40 overflow-y-auto lg:hidden"
          >
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <button className="flex items-center space-x-3 text-gray-700 w-full p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <MapPin size={24} />
                  <span className="font-medium">Localisation</span>
                </button>
                <button className="flex items-center space-x-3 text-gray-700 w-full p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <Heart size={24} />
                  <span className="font-medium">Favoris</span>
                </button>
                <button className="flex items-center space-x-3 text-gray-700 w-full p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <User size={24} />
                  <span className="font-medium">Mon Compte</span>
                </button>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-lg mb-4">Catégories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      className="block w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors text-gray-700"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
