'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight, FaGasPump, FaCog, FaRoad } from 'react-icons/fa';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { CARS } from '@/constants/content';

export function CarCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (newDir: number) => {
    setDirection(newDir);
    setActive((prev) => (prev + newDir + CARS.length) % CARS.length);
  };

  const car = CARS[active];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? '60%' : '-60%', opacity: 0, scale: 0.9 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-60%' : '60%', opacity: 0, scale: 0.9 }),
  };

  return (
    <div className="relative">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* Image panel */}
        <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden bg-white/5">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={active}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={car.image}
                alt={car.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />
              {car.badge && (
                <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                  {car.badge}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange-500/80 transition-colors cursor-pointer z-10"
            aria-label="Назад"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange-500/80 transition-colors cursor-pointer z-10"
            aria-label="Вперёд"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Info panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div>
              <p className="text-gray-500 text-sm mb-1">{car.year} · {car.mileage}</p>
              <h3 className="font-space text-4xl font-bold text-white">{car.name}</h3>
              <p className="text-orange-500 text-2xl font-semibold mt-2">{car.price}</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: FaGasPump, val: car.specs.engine },
                { icon: FaCog, val: car.specs.transmission },
                { icon: FaRoad, val: car.specs.drive },
              ].map(({ icon: Icon, val }) => (
                <div key={val} className="bg-white/5 border border-white/8 rounded-xl p-3 text-center">
                  <Icon className="text-orange-500 mx-auto mb-1.5" />
                  <p className="text-white text-xs font-medium">{val}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <MagneticButton variant="primary" className="flex-1">
                Подробнее
              </MagneticButton>
              <MagneticButton variant="secondary" className="flex-1">
                Тест-драйв
              </MagneticButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {CARS.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > active ? 1 : -1); setActive(i); }}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              i === active ? 'w-8 h-2 bg-orange-500' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Авто ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
