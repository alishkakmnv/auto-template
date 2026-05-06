'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SERVICE_TYPES } from '@/constants/content';
import type { FormData } from '@/types';
import { FaUser, FaPhone, FaCommentDots, FaCheckCircle } from 'react-icons/fa';

const STEPS = ['Контакты', 'Услуга', 'Отправка'];

function Confetti() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: ['#FF6B35', '#FFB347', '#FFF', '#FFD700'][i % 4],
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: 400,
            opacity: [1, 1, 0],
            rotate: Math.random() * 720 - 360,
            x: Math.random() * 200 - 100,
          }}
          transition={{ duration: 1.5 + Math.random(), delay: Math.random() * 0.5, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export function LeadForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<FormData>();

  const nextStep = async () => {
    const fields = step === 0 ? (['name', 'phone'] as const) : (['serviceType'] as const);
    const valid = await trigger(fields);
    if (valid) setStep((s) => Math.min(s + 1, 2));
  };

  const onSubmit = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setSubmitted(true);
      setShowConfetti(false);
    }, 1200);
  };

  const inputClass = (hasError: boolean) =>
    `w-full bg-white/5 border ${hasError ? 'border-red-500/60' : 'border-white/10'} text-white placeholder-gray-500 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-orange-500/60 transition-colors duration-200`;

  return (
    <section id="lead-form" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionTitle
          label="Заявка"
          title="Оставить заявку"
          subtitle="Заполните форму и мы свяжемся с вами в течение 15 минут"
        />

        <div className="max-w-xl mx-auto">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative text-center py-16 px-8 bg-white/5 border border-orange-500/30 rounded-3xl overflow-hidden"
              >
                <Confetti />
                <motion.div
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-orange-500/10 rounded-full border border-orange-500/30 mb-6"
                >
                  <FaCheckCircle className="text-orange-500 text-4xl" />
                </motion.div>
                <h3 className="font-space text-3xl font-bold text-white mb-3">Заявка принята!</h3>
                <p className="text-gray-400">
                  Спасибо, <span className="text-white">{getValues('name')}</span>! Мы позвоним вам
                  на <span className="text-orange-500">{getValues('phone')}</span> в ближайшее время.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden"
              >
                {showConfetti && <Confetti />}

                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between mb-3">
                    {STEPS.map((s, i) => (
                      <div
                        key={s}
                        className={`text-xs font-medium transition-colors duration-300 ${i <= step ? 'text-orange-500' : 'text-gray-600'}`}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full"
                      animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div
                        key="step0"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.35 }}
                        className="space-y-4"
                      >
                        <div className="relative">
                          <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                          <input
                            {...register('name', { required: 'Введите имя', minLength: { value: 2, message: 'Минимум 2 символа' } })}
                            placeholder="Ваше имя"
                            className={`${inputClass(!!errors.name)} pl-11`}
                          />
                          {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>}
                        </div>
                        <div className="relative">
                          <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                          <input
                            {...register('phone', {
                              required: 'Введите номер телефона',
                              pattern: { value: /^[\d\s\+\-\(\)]{10,}$/, message: 'Некорректный номер' },
                            })}
                            placeholder="+7 (___) ___-__-__"
                            className={`${inputClass(!!errors.phone)} pl-11`}
                          />
                          {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone.message}</p>}
                        </div>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.35 }}
                        className="space-y-4"
                      >
                        <select
                          {...register('serviceType', { required: 'Выберите услугу' })}
                          className={`${inputClass(!!errors.serviceType)} appearance-none cursor-pointer`}
                        >
                          <option value="" className="bg-[#1a1a1a]">Выберите услугу...</option>
                          {SERVICE_TYPES.map((t) => (
                            <option key={t} value={t} className="bg-[#1a1a1a]">{t}</option>
                          ))}
                        </select>
                        {errors.serviceType && <p className="text-red-400 text-xs mt-1.5">{errors.serviceType.message}</p>}

                        <div className="relative">
                          <FaCommentDots className="absolute left-4 top-4 text-gray-500 text-sm" />
                          <textarea
                            {...register('comment')}
                            placeholder="Дополнительный комментарий (необязательно)"
                            rows={4}
                            className={`${inputClass(false)} pl-11 resize-none`}
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.35 }}
                        className="space-y-3"
                      >
                        <h4 className="text-white font-medium mb-4">Проверьте данные:</h4>
                        {[
                          { label: 'Имя', val: getValues('name') },
                          { label: 'Телефон', val: getValues('phone') },
                          { label: 'Услуга', val: getValues('serviceType') },
                        ].map(({ label, val }) => (
                          <div key={label} className="flex justify-between py-3 border-b border-white/8">
                            <span className="text-gray-500 text-sm">{label}</span>
                            <span className="text-white text-sm font-medium">{val}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex gap-3 mt-8">
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-4 rounded-xl transition-colors duration-200 cursor-pointer"
                      >
                        Назад
                      </button>
                    )}
                    {step < 2 ? (
                      <motion.button
                        type="button"
                        onClick={nextStep}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-orange-500 hover:bg-orange-400 text-white font-semibold py-4 rounded-xl transition-colors duration-200 cursor-pointer"
                      >
                        Далее
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-orange-500 hover:bg-orange-400 text-white font-semibold py-4 rounded-xl transition-colors duration-200 cursor-pointer"
                      >
                        Отправить заявку
                      </motion.button>
                    )}
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
