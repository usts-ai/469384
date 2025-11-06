import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Shield, Truck, CreditCard, Clock, Users } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Géolocalisation intelligente',
      description: 'Trouvez instantanément les meilleurs produits près de chez vous',
      color: 'from-[#E60023] to-[#FF6F00]',
      delay: 0.1,
    },
    {
      icon: Truck,
      title: 'Livraison express',
      description: 'Recevez vos achats en quelques heures seulement',
      color: 'from-[#4CAF50] to-[#66BB6A]',
      delay: 0.2,
    },
    {
      icon: Shield,
      title: 'Paiement sécurisé',
      description: 'Transactions protégées avec cryptage de bout en bout',
      color: 'from-[#2196F3] to-[#03A9F4]',
      delay: 0.3,
    },
    {
      icon: Users,
      title: 'Communauté locale',
      description: 'Soutenez les commerçants de votre quartier',
      color: 'from-[#9C27B0] to-[#BA68C8]',
      delay: 0.4,
    },
    {
      icon: Clock,
      title: 'Support 24/7',
      description: 'Une équipe à votre écoute à tout moment',
      color: 'from-[#FF9800] to-[#FFB74D]',
      delay: 0.5,
    },
    {
      icon: CreditCard,
      title: 'Moyens de paiement variés',
      description: 'CB, PayPal, Apple Pay et bien plus encore',
      color: 'from-[#00BCD4] to-[#26C6DA]',
      delay: 0.6,
    },
  ];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Pourquoi choisir{' '}
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              LocalMarket
            </span>{' '}
            ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une expérience d&apos;achat unique qui allie modernité et proximité
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
              >
                <feature.icon size={32} className="text-white" />
              </motion.div>

              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
