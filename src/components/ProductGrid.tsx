import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, MapPin, Star, TrendingUp } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  seller: string;
  distance: string;
  badge?: string;
}

const ProductGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filters = ['Tous', 'Électronique', 'Mode', 'Maison', 'Sports', 'Beauté'];

  const products: Product[] = [
    {
      id: 1,
      name: 'Écouteurs Sans Fil Premium',
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.8,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop',
      seller: 'TechStore Paris',
      distance: '1.2 km',
      badge: 'Promo',
    },
    {
      id: 2,
      name: 'Montre Connectée Sport',
      price: 199.99,
      rating: 4.9,
      reviews: 456,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop',
      seller: 'SportLife Lyon',
      distance: '0.8 km',
      badge: 'Nouveau',
    },
    {
      id: 3,
      name: 'Sac à Dos Design',
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.6,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
      seller: 'Fashion Store',
      distance: '2.1 km',
    },
    {
      id: 4,
      name: 'Cafetière Italienne',
      price: 45.00,
      rating: 4.7,
      reviews: 312,
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop',
      seller: 'Maison & Co',
      distance: '1.5 km',
      badge: 'Top vente',
    },
    {
      id: 5,
      name: 'Baskets Running Pro',
      price: 129.99,
      originalPrice: 159.99,
      rating: 4.9,
      reviews: 567,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
      seller: 'SportZone',
      distance: '0.5 km',
      badge: 'Promo',
    },
    {
      id: 6,
      name: 'Lunettes de Soleil',
      price: 79.99,
      rating: 4.5,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
      seller: 'Optic Pro',
      distance: '1.8 km',
    },
    {
      id: 7,
      name: 'Enceinte Bluetooth',
      price: 149.99,
      rating: 4.8,
      reviews: 445,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
      seller: 'AudioTech',
      distance: '2.3 km',
      badge: 'Nouveau',
    },
    {
      id: 8,
      name: 'Coussin Déco Moderne',
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.4,
      reviews: 178,
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=500&fit=crop',
      seller: 'DécoHome',
      distance: '1.1 km',
    },
  ];

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="text-[#E60023]" size={32} />
            <h2 className="text-4xl lg:text-5xl font-bold">
              Produits{' '}
              <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
                populaires
              </span>
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les meilleurs produits de votre quartier
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {product.badge && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-bold text-white ${
                      product.badge === 'Promo'
                        ? 'bg-gradient-to-r from-[#E60023] to-[#FF6F00]'
                        : product.badge === 'Nouveau'
                        ? 'bg-gradient-to-r from-[#4CAF50] to-[#66BB6A]'
                        : 'bg-gradient-to-r from-[#FFC107] to-[#FF9800]'
                    }`}
                  >
                    {product.badge}
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
                >
                  <Heart
                    size={20}
                    className={`transition-all ${
                      favorites.includes(product.id)
                        ? 'fill-[#E60023] text-[#E60023]'
                        : 'text-gray-600'
                    }`}
                  />
                </motion.button>

                <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <MapPin size={14} className="text-[#E60023]" />
                  <span className="text-xs font-medium">{product.distance}</span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="font-bold text-lg text-gray-800 line-clamp-2 group-hover:text-[#E60023] transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'fill-[#FFC107] text-[#FFC107]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <div className="text-sm text-gray-600">
                  Vendu par <span className="font-medium text-gray-800">{product.seller}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <div className="text-2xl font-bold text-gray-800">{product.price}€</div>
                    {product.originalPrice && (
                      <div className="text-sm text-gray-400 line-through">
                        {product.originalPrice}€
                      </div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white p-3 rounded-full shadow-lg"
                  >
                    <ShoppingCart size={20} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl"
          >
            Voir tous les produits
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductGrid;
