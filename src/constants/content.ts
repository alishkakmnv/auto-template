import type { CarItem, PricingItem, ServiceItem, StatItem, TimelineItem, WhyUsItem } from '@/types';

export const SITE_NAME = 'АвтоПремиум';

export const NAV_LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'Каталог', href: '#catalog' },
  { label: 'О компании', href: '#about' },
  { label: 'Контакты', href: '#contacts' },
];

export const HERO_CONTENT = {
  dealership: {
    headline: ['Ваш идеальный', 'автомобиль'],
    subheadline: 'Более 500 автомобилей в наличии. Выгодные условия кредита и трейд-ин.',
    cta: 'Смотреть каталог',
    ctaSecondary: 'Получить консультацию',
    typewriterWords: ['мечты', 'стиля', 'комфорта', 'свободы'],
  },
  service: {
    headline: ['Профессиональный', 'автосервис'],
    subheadline: 'Диагностика, ремонт и техническое обслуживание любой марки. Гарантия на все работы.',
    cta: 'Записаться на сервис',
    ctaSecondary: 'Узнать стоимость',
    typewriterWords: ['качества', 'надёжности', 'доверия', 'мастерства'],
  },
};

export const DEALERSHIP_SERVICES: ServiceItem[] = [
  {
    icon: 'car',
    title: 'Продажа автомобилей',
    description: 'Широкий выбор новых и автомобилей с пробегом от ведущих мировых производителей.',
  },
  {
    icon: 'refresh',
    title: 'Трейд-ин',
    description: 'Обменяйте ваш автомобиль на новый с доплатой. Оценка за 15 минут.',
  },
  {
    icon: 'credit',
    title: 'Кредитные программы',
    description: 'Выгодные условия автокредита от 3,5% годовых. Одобрение за 2 часа.',
  },
  {
    icon: 'shield',
    title: 'Страхование',
    description: 'КАСКО и ОСАГО по лучшим тарифам. Партнёрство с ведущими страховщиками.',
  },
  {
    icon: 'document',
    title: 'Помощь с документами',
    description: 'Полное юридическое сопровождение сделки. Регистрация в ГИБДД.',
  },
  {
    icon: 'support',
    title: 'Гарантийное обслуживание',
    description: 'Официальная гарантия производителя. Сервисная поддержка 24/7.',
  },
];

export const SERVICE_CENTER_SERVICES: ServiceItem[] = [
  {
    icon: 'wrench',
    title: 'Ремонт двигателя',
    description: 'Капитальный и текущий ремонт двигателей любых марок. Диагностика бесплатно.',
    price: 'от 5 000 ₽',
  },
  {
    icon: 'diagnostic',
    title: 'Компьютерная диагностика',
    description: 'Полная диагностика электронных систем автомобиля за 30 минут.',
    price: 'от 1 500 ₽',
  },
  {
    icon: 'maintenance',
    title: 'Техническое обслуживание',
    description: 'Регламентное ТО по нормативам производителя. Оригинальные запчасти.',
    price: 'от 3 000 ₽',
  },
  {
    icon: 'detailing',
    title: 'Детейлинг',
    description: 'Профессиональная химчистка, полировка и защитные покрытия кузова.',
    price: 'от 8 000 ₽',
  },
  {
    icon: 'tire',
    title: 'Шиномонтаж',
    description: 'Сезонная замена, балансировка и хранение шин. Быстро и качественно.',
    price: 'от 800 ₽',
  },
  {
    icon: 'body',
    title: 'Кузовной ремонт',
    description: 'Устранение вмятин, царапин и сложных повреждений. Покраска в цвет.',
    price: 'от 4 000 ₽',
  },
];

export const CARS: CarItem[] = [
  {
    id: 1,
    name: 'BMW 5 Series',
    price: '4 850 000 ₽',
    year: 2024,
    mileage: 'Новый',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    badge: 'Хит продаж',
    specs: { engine: '2.0 л / 190 л.с.', transmission: 'Автомат', drive: 'Задний' },
  },
  {
    id: 2,
    name: 'Mercedes-Benz E-Class',
    price: '5 200 000 ₽',
    year: 2024,
    mileage: 'Новый',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    badge: 'Новинка',
    specs: { engine: '2.0 л / 197 л.с.', transmission: 'Автомат', drive: 'Задний' },
  },
  {
    id: 3,
    name: 'Audi Q7',
    price: '6 900 000 ₽',
    year: 2023,
    mileage: '12 000 км',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    specs: { engine: '3.0 л / 340 л.с.', transmission: 'Автомат', drive: 'Полный' },
  },
  {
    id: 4,
    name: 'Porsche Cayenne',
    price: '9 500 000 ₽',
    year: 2024,
    mileage: 'Новый',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    badge: 'Премиум',
    specs: { engine: '3.0 л / 340 л.с.', transmission: 'Автомат', drive: 'Полный' },
  },
  {
    id: 5,
    name: 'Toyota Camry',
    price: '2 900 000 ₽',
    year: 2024,
    mileage: 'Новый',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    specs: { engine: '2.5 л / 181 л.с.', transmission: 'Автомат', drive: 'Передний' },
  },
  {
    id: 6,
    name: 'Land Rover Defender',
    price: '8 200 000 ₽',
    year: 2023,
    mileage: '8 000 км',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    specs: { engine: '3.0 л / 300 л.с.', transmission: 'Автомат', drive: 'Полный' },
  },
];

export const PRICING: PricingItem[] = [
  { service: 'Замена масла + фильтр', price: '2 500 ₽', duration: '30 мин' },
  { service: 'Компьютерная диагностика', price: '1 500 ₽', duration: '30 мин' },
  { service: 'Замена тормозных колодок', price: '3 500 ₽', duration: '1 час', popular: true },
  { service: 'Регулировка развал-схождения', price: '2 800 ₽', duration: '45 мин' },
  { service: 'Замена ремня ГРМ', price: '8 000 ₽', duration: '3 часа' },
  { service: 'Полный кузовной детейлинг', price: '15 000 ₽', duration: '8 часов' },
  { service: 'ТО-1 (15 000 км)', price: '4 500 ₽', duration: '2 часа', popular: true },
  { service: 'Антикоррозийная обработка', price: '6 000 ₽', duration: '4 часа' },
];

export const STATS: StatItem[] = [
  { value: 15, suffix: '+', label: 'Лет на рынке' },
  { value: 12000, suffix: '+', label: 'Довольных клиентов' },
  { value: 500, suffix: '+', label: 'Автомобилей в год' },
  { value: 98, suffix: '%', label: 'Положительных отзывов' },
];

export const TIMELINE: TimelineItem[] = [
  { year: '2009', title: 'Открытие', description: 'Основание компании с первым шоурумом на 500 м²' },
  { year: '2013', title: 'Расширение', description: 'Открытие сервисного центра и склада запчастей' },
  { year: '2017', title: 'Партнёрство', description: 'Официальный дилер BMW, Mercedes-Benz и Audi' },
  { year: '2020', title: 'Цифровизация', description: 'Запуск онлайн-каталога и виртуального шоурума' },
  { year: '2023', title: 'Лидерство', description: 'Лучший автодилер региона по версии AutoRating' },
  { year: '2024', title: 'Сегодня', description: 'Более 50 специалистов и 3 локации в городе' },
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  { icon: 'award', title: 'Официальный дилер', description: 'Гарантия производителя на все автомобили и оригинальные запчасти' },
  { icon: 'clock', title: 'Быстрое оформление', description: 'Покупка автомобиля за один день. Документы оформляем за вас' },
  { icon: 'price', title: 'Честные цены', description: 'Никаких скрытых наценок. Прозрачное ценообразование на все услуги' },
  { icon: 'team', title: 'Опытные специалисты', description: 'Сертифицированные мастера с опытом более 10 лет' },
  { icon: 'warranty', title: 'Гарантия качества', description: 'Гарантия на все выполненные работы от 6 месяцев' },
  { icon: 'support', title: 'Поддержка 24/7', description: 'Онлайн-консультация и помощь на дороге в любое время' },
];

export const CONTACT_INFO = {
  address: 'г. Москва, ул. Автомобильная, 42',
  phone: '+7 (495) 123-45-67',
  email: 'info@autopremium.ru',
  hours: 'Пн-Вс: 9:00 — 21:00',
  mapUrl: 'https://maps.google.com',
};

export const SERVICE_TYPES = [
  'Выбор и покупка автомобиля',
  'Трейд-ин',
  'Кредит и страхование',
  'Диагностика',
  'Техническое обслуживание',
  'Кузовной ремонт',
  'Детейлинг',
  'Другое',
];
