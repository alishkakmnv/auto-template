'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { StatsCounter } from './StatsCounter';
import { Timeline } from './Timeline';
import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        {/* Top: image + text */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative h-80 md:h-[480px] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80"
                alt="О компании АвтоПремиум"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-orange-500 text-white rounded-2xl p-5 shadow-2xl shadow-orange-500/30"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="font-space text-3xl font-bold">15+</p>
              <p className="text-sm text-orange-100">лет на рынке</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-orange-500 text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              О компании
            </span>
            <h2 className="font-space text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              АвтоПремиум — ваш надёжный партнёр
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              С 2009 года мы помогаем тысячам клиентов найти автомобиль мечты и поддерживать его
              в идеальном состоянии. Наша миссия — предоставлять услуги мирового уровня с заботой
              о каждом клиенте.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Официальный дилер BMW, Mercedes-Benz, Audi и 12 других брендов. Собственный сервисный
              центр площадью 3 000 м² с современным оборудованием и командой сертифицированных
              специалистов.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mb-24">
          <StatsCounter />
        </div>

        {/* Timeline */}
        <SectionTitle
          label="Наша история"
          title="Путь к лидерству"
          subtitle="Каждый год мы становимся лучше, чтобы вы получали больше"
        />
        <Timeline />
      </div>
    </section>
  );
}
