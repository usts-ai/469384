import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    'À propos': ['Notre histoire', 'Nos valeurs', 'Carrières', 'Presse'],
    'Support': ['Centre d&apos;aide', 'Conditions générales', 'Confidentialité', 'Cookies'],
    'Vendeurs': ['Devenir vendeur', 'Espace vendeur', 'Guide vendeur', 'Tarifs'],
    'Acheteurs': ['Comment acheter', 'Livraison', 'Retours', 'FAQ'],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
                LocalMarket
              </div>
              <p className="text-gray-400 leading-relaxed">
                La marketplace qui révolutionne le commerce de proximité. 
                Achetez local, soutenez votre quartier.
              </p>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-400">
                  <MapPin size={18} className="text-[#E60023]" />
                  <span>Paris, France</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone size={18} className="text-[#E60023]" />
                  <span>+33 1 23 45 67 89</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail size={18} className="text-[#E60023]" />
                  <span>contact@localmarket.fr</span>
                </div>
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([title, links], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="font-bold text-lg mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#E60023' }}
                      className="text-gray-400 hover:text-[#E60023] transition-all inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-2xl p-8 mb-12 border border-gray-800"
        >
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-2xl font-bold">Restez informé de nos offres</h3>
            <p className="text-gray-400">
              Inscrivez-vous à notre newsletter et recevez les meilleures promos
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-4 rounded-full bg-gray-800 border border-gray-700 focus:border-[#E60023] focus:outline-none text-white placeholder-gray-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>S&apos;inscrire</span>
                <Send size={18} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm"
            >
              © 2025 LocalMarket. Tous droits réservés.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 ${social.color} transition-colors`}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 text-sm text-gray-400"
            >
              <button className="hover:text-[#E60023] transition-colors">
                Mentions légales
              </button>
              <span>•</span>
              <button className="hover:text-[#E60023] transition-colors">
                CGU
              </button>
              <span>•</span>
              <button className="hover:text-[#E60023] transition-colors">
                CGV
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
