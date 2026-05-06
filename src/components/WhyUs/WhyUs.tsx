'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { WHY_US_ITEMS } from '@/constants/content';
import {
  FaAward, FaClock, FaDollarSign, FaUsers, FaShieldAlt, FaHeadset,
} from 'react-icons/fa';

const iconMap: Record<string, React.ElementType> = {
  award: FaAward, clock: FaClock, price: FaDollarSign,
  team: FaUsers, warranty: FaShieldAlt, support: FaHeadset,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export function WhyUs() {
  return (
    <section id="why-us" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/3 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionTitle
          label="Преимущества"
          title="Почему выбирают нас"
          subtitle="Более 12 000 клиентов уже оценили наш сервис. Присоединяйтесь"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {WHY_US_ITEMS.map((item) => {
            const Icon = iconMap[item.icon] ?? FaAward;
            return (
              <motion.div key={item.title} variants={itemVariants}>
                <GlassCard className="p-7 h-full group hover:border-orange-500/25 transition-all duration-500">
                  <div className="flex items-start gap-5">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 transition-colors duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Icon className="text-orange-500 text-lg" />
                    </motion.div>
                    <div>
                      <h3 className="font-space font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600/20 to-orange-500/10 border border-orange-500/20 p-10 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />
          <h3 className="relative font-space text-3xl font-bold text-white mb-4">
            Готовы начать?
          </h3>
          <p className="relative text-gray-300 mb-8 max-w-md mx-auto">
            Запишитесь на бесплатную консультацию и мы подберём идеальный вариант именно для вас
          </p>
          <motion.button
            onClick={() => document.querySelector('#lead-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold px-10 py-4 rounded-2xl transition-colors duration-300 cursor-pointer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Получить консультацию
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
