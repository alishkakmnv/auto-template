export type SiteMode = 'dealership' | 'service';

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  price?: string;
}

export interface CarItem {
  id: number;
  name: string;
  price: string;
  year: number;
  mileage: string;
  image: string;
  badge?: string;
  specs: {
    engine: string;
    transmission: string;
    drive: string;
  };
}

export interface PricingItem {
  service: string;
  price: string;
  duration: string;
  popular?: boolean;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface WhyUsItem {
  icon: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface FormData {
  name: string;
  phone: string;
  serviceType: string;
  comment: string;
}
