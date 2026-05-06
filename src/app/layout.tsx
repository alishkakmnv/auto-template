import type { Metadata } from 'next';
import './globals.css';
import { ModeProvider } from '@/context/ModeContext';

export const metadata: Metadata = {
  title: 'АвтоПремиум — Автосалон и Автосервис',
  description:
    'Официальный дилер BMW, Mercedes-Benz, Audi. Продажа автомобилей, трейд-ин, кредит. Профессиональный сервисный центр.',
  keywords: 'автосалон, автосервис, купить авто, трейд-ин, автокредит, ремонт авто',
  openGraph: {
    title: 'АвтоПремиум — Автосалон и Автосервис',
    description: 'Более 15 лет на рынке. 12 000+ довольных клиентов.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="antialiased">
        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  );
}
