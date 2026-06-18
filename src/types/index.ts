export interface LeadFormData {
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  specialization: string;
  message?: string;
}

export interface WhyBrazilCard {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
}

export interface MiniResidencia {
  id: string;
  name: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
