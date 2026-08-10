export type PageView = 'home' | 'treatments' | 'doctor' | 'cases' | 'gallery' | 'contact';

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
