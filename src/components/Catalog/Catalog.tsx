'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { CarCarousel } from './CarCarousel';
import { PricingTable } from './PricingTable';
import { useMode } from '@/hooks/useMode';

export function Catalog() {
  const { mode } = useMode();

  return (
    <section id="catalog" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionTitle
          label={mode === 'dealership' ? 'Каталог авто' : 'Прайс-лист'}
          title={mode === 'dealership' ? 'Автомобили\nв наличии' : 'Стоимость\nработ'}
          subtitle={
            mode === 'dealership'
              ? 'Более 500 автомобилей. Новые и с пробегом от проверенных владельцев'
              : 'Прозрачное ценообразование без скрытых доплат'
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {mode === 'dealership' ? <CarCarousel /> : <PricingTable />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
