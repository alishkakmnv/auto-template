'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { NAV_LINKS, CONTACT_INFO, SITE_NAME } from '@/constants/content';
import { FaTelegramPlane, FaWhatsapp, FaInstagram, FaVk, FaArrowUp } from 'react-icons/fa';

const SOCIAL = [
  { icon: FaTelegramPlane, href: '#', label: 'Telegram' },
  { icon: FaWhatsapp, href: '#', label: 'WhatsApp' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaVk, href: '#', label: 'VKontakte' },
];

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setVisible(v > 0.1);
    });
  }, [scrollYProgress]);

  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="relative w-12 h-12 cursor-pointer"
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8, y: visible ? 0 : 10 }}
      transition={{ duration: 0.35 }}
      aria-label="Наверх"
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none" />
        <motion.circle
          cx="50" cy="50" r="45"
          stroke="#FF6B35" strokeWidth="4" fill="none"
          strokeDasharray="283"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">
        <FaArrowUp className="text-white text-sm" />
      </div>
    </motion.button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-space text-2xl font-bold text-white mb-4">
              <span className="text-orange-500">Авто</span>Премиум
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Официальный дилер и сервисный центр. Более 15 лет на рынке.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/30 rounded-xl flex items-center justify-center text-gray-400 hover:text-orange-400 transition-all duration-300"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Навигация</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-500 hover:text-orange-400 text-sm transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Услуги</h4>
            <ul className="space-y-3">
              {['Продажа авто', 'Трейд-ин', 'Автокредит', 'Диагностика', 'Ремонт', 'Детейлинг'].map((s) => (
                <li key={s}>
                  <span className="text-gray-500 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li><a href={`tel:${CONTACT_INFO.phone}`} className="text-gray-500 hover:text-orange-400 text-sm transition-colors">{CONTACT_INFO.phone}</a></li>
              <li><a href={`mailto:${CONTACT_INFO.email}`} className="text-gray-500 hover:text-orange-400 text-sm transition-colors">{CONTACT_INFO.email}</a></li>
              <li><span className="text-gray-500 text-sm">{CONTACT_INFO.address}</span></li>
              <li><span className="text-gray-500 text-sm">{CONTACT_INFO.hours}</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/8">
          <p className="text-gray-600 text-sm">
            © {year} {SITE_NAME}. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              Пользовательское соглашение
            </a>
            <ScrollToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
