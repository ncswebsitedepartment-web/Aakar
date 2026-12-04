export type PageView = 'home' | 'about' | 'treatments' | 'doctor' | 'cases' | 'gallery' | 'contact' | 'buccal-fat' | 'blogs';

export interface BlogSEO {
  title: string;
  description: string;
  focusKeyword: string;
  keywords: string[];
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  robots?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
  seo: BlogSEO;
}
export type TreatmentCategory = 'all' | 'breast' | 'body' | 'face' | 'reconstructive' | 'non-surgical';

export interface Treatment {
  id: string;
  title: string;
  category: TreatmentCategory;
  subtitle: string;
  description: string;
  image: string;
  duration: string;
  anesthesia: string;
  recovery: string;
  highlights: string[];
  idealCandidate: string[];
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: TreatmentCategory;
  procedure: string;
  age: string;
  timeframe: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  keyOutcomes: string[];
}

export interface DoctorProfile {
  name: string;
  title: string;
  qualifications: string;
  experienceYears: number;
  surgeriesCount: number;
  bio: string[];
  specialties: string[];
  memberships: string[];
  hospitalAffiliations: string[];
  image: string;
  consultationImage: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  procedure: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  category: 'general' | 'procedure' | 'recovery' | 'cost';
  question: string;
  answer: string;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
