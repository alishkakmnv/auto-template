'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ServiceCard } from './ServiceCard';
import { useMode } from '@/hooks/useMode';
import { DEALERSHIP_SERVICES, SERVICE_CENTER_SERVICES } from '@/constants/content';

export function Services() {
  const { mode } = useMode();
  const services = mode === 'dealership' ? DEALERSHIP_SERVICES : SERVICE_CENTER_SERVICES;

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionTitle
          label="Наши услуги"
          title={mode === 'dealership' ? 'Полный цикл\nпокупки авто' : 'Профессиональный\nсервис'}
          subtitle={
            mode === 'dealership'
              ? 'Всё что нужно для покупки автомобиля мечты — в одном месте'
              : 'Комплексный уход за вашим автомобилем от диагностики до детейлинга'
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((item, i) => (
              <ServiceCard key={item.title} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
