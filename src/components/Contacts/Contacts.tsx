'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { CONTACT_INFO } from '@/constants/content';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const CONTACT_CARDS = [
  { icon: FaMapMarkerAlt, label: 'Адрес', value: CONTACT_INFO.address, color: 'text-orange-500' },
  { icon: FaPhone, label: 'Телефон', value: CONTACT_INFO.phone, color: 'text-orange-500', href: `tel:${CONTACT_INFO.phone}` },
  { icon: FaEnvelope, label: 'Email', value: CONTACT_INFO.email, color: 'text-orange-500', href: `mailto:${CONTACT_INFO.email}` },
  { icon: FaClock, label: 'Часы работы', value: CONTACT_INFO.hours, color: 'text-orange-500' },
];

export function Contacts() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="contacts" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionTitle
          label="Контакты"
          title="Мы рядом"
          subtitle="Приходите, звоните или пишите — всегда рады помочь"
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONTACT_CARDS.map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ perspective: 600 }}
                onHoverStart={() => setFlipped(i)}
                onHoverEnd={() => setFlipped(null)}
              >
                <motion.div
                  animate={{ rotateY: flipped === i ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative h-36"
                >
                  {/* Front */}
                  <GlassCard
                    tilt={false}
                    className="absolute inset-0 flex flex-col justify-center p-5"
                    style={{ backfaceVisibility: 'hidden' } as React.CSSProperties}
                  >
                    <Icon className={`${Icon === FaPhone || Icon === FaEnvelope ? 'text-orange-500' : 'text-orange-500'} text-2xl mb-3`} />
                    <p className="text-gray-500 text-xs mb-1">{label}</p>
                    {href ? (
                      <a href={href} className="text-white font-medium text-sm hover:text-orange-400 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white font-medium text-sm">{value}</p>
                    )}
                  </GlassCard>

                  {/* Back */}
                  <GlassCard
                    tilt={false}
                    className="absolute inset-0 flex flex-col items-center justify-center p-5 bg-orange-500/15 border-orange-500/30"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' } as React.CSSProperties}
                  >
                    <Icon className="text-orange-400 text-3xl mb-2" />
                    <p className="text-white text-xs font-medium text-center">{value}</p>
                  </GlassCard>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-80 md:h-full min-h-80 rounded-3xl overflow-hidden border border-white/10 relative"
          >
            {/* Map placeholder — replace with real embed */}
            <div className="absolute inset-0 bg-white/5 flex flex-col items-center justify-center gap-4">
              <div className="text-center">
                <FaMapMarkerAlt className="text-orange-500 text-4xl mx-auto mb-3" />
                <p className="text-white font-medium">{CONTACT_INFO.address}</p>
                <p className="text-gray-500 text-sm mt-2">Нажмите для открытия карты</p>
              </div>
              <a
                href={`https://maps.google.com/search/${encodeURIComponent(CONTACT_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
              >
                Открыть в Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
