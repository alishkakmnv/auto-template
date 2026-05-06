'use client';

import { motion } from 'framer-motion';
import { FaClock, FaFire } from 'react-icons/fa';
import { PRICING } from '@/constants/content';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function PricingTable() {
  return (
    <div className="space-y-3">
      {PRICING.map((item, i) => (
        <motion.div
          key={item.service}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 group cursor-default
            ${item.popular
              ? 'bg-orange-500/10 border-orange-500/40 hover:bg-orange-500/15'
              : 'bg-white/5 border-white/8 hover:bg-white/8 hover:border-white/15'
            }`}
        >
          {item.popular && (
            <div className="absolute -top-2.5 left-5 flex items-center gap-1 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              <FaFire className="text-xs" /> Популярно
            </div>
          )}
          <div className="flex-1">
            <p className="text-white font-medium group-hover:text-orange-400 transition-colors duration-200">
              {item.service}
            </p>
            <p className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
              <FaClock /> {item.duration}
            </p>
          </div>
          <div className="text-right ml-6">
            <p className="text-orange-500 font-semibold text-lg">{item.price}</p>
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="pt-4"
      >
        <MagneticButton variant="primary" className="w-full justify-center">
          Записаться на сервис
        </MagneticButton>
      </motion.div>
    </div>
  );
}
