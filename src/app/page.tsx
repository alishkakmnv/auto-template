'use client';

import { Navigation } from '@/components/Navigation/Navigation';
import { Hero } from '@/components/Hero/Hero';
import { Services } from '@/components/Services/Services';
import { Catalog } from '@/components/Catalog/Catalog';
import { About } from '@/components/About/About';
import { WhyUs } from '@/components/WhyUs/WhyUs';
import { LeadForm } from '@/components/LeadForm/LeadForm';
import { Contacts } from '@/components/Contacts/Contacts';
import { Footer } from '@/components/Footer/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      <CustomCursor />
      <Navigation />
      <Hero />
      <Services />
      <Catalog />
      <About />
      <WhyUs />
      <LeadForm />
      <Contacts />
      <Footer />
    </main>
  );
}
