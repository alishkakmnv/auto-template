'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import type { ServiceItem } from '@/types';
import {
  FaCar, FaSync, FaCreditCard, FaShieldAlt, FaFileAlt, FaHeadset,
  FaWrench, FaSearch, FaTools, FaStar, FaTachometerAlt, FaPaintBrush,
} from 'react-icons/fa';

const iconMap: Record<string, React.ElementType> = {
  car: FaCar, refresh: FaSync, credit: FaCreditCard, shield: FaShieldAlt,
  document: FaFileAlt, support: FaHeadset, wrench: FaWrench, diagnostic: FaSearch,
  maintenance: FaTools, detailing: FaStar, tire: FaTachometerAlt, body: FaPaintBrush,
};

interface ServiceCardProps {
  item: ServiceItem;
  index: number;
}

export function ServiceCard({ item, index }: ServiceCardProps) {
  const Icon = iconMap[item.icon] ?? FaTools;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard className="p-6 h-full group cursor-default hover:border-orange-500/30 transition-all duration-500">
        <div className="mb-5">
          <motion.div
            className="w-14 h-14 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors duration-300"
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.4 }}
          >
            <Icon className="text-orange-500 text-xl" />
          </motion.div>
        </div>
        <h3 className="font-space font-semibold text-white text-lg mb-2 group-hover:text-orange-400 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
        {item.price && (
          <div className="mt-4 pt-4 border-t border-white/5">
            <span className="text-orange-500 font-semibold text-sm">{item.price}</span>
          </div>
        )}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-400 rounded-b-2xl origin-left"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
        />
      </GlassCard>
    </motion.div>
  );
}
