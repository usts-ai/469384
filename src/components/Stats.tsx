import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, ShoppingBag, Store, TrendingUp } from 'lucide-react';

interface StatProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

const AnimatedCounter: React.FC<StatProps> = ({ end, duration = 2, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className="text-5xl lg:text-6xl font-bold">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </div>
  );
};

const Stats: React.FC = () => {
  const stats = [
    {
      icon: Users,
      value: 50000,
      suffix: '+',
      label: 'Utilisateurs actifs',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Store,
      value: 10000,
      suffix: '+',
      label: 'Vendeurs partenaires',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: ShoppingBag,
      value: 250000,
      suffix: '+',
      label: 'Produits disponibles',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: TrendingUp,
      value: 98,
      suffix: '%',
      label: 'Satisfaction client',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="py-20 bg-gradient-to-r from-[#E60023] to-[#FF6F00] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Des chiffres qui parlent
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Rejoignez des milliers d&apos;utilisateurs satisfaits
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center text-white border border-white/20 shadow-xl"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg`}
              >
                <stat.icon size={40} className="text-white" />
              </motion.div>

              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                duration={2.5}
              />

              <p className="text-lg mt-3 text-white/90 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
