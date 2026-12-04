import { DoctorProfile, Treatment, BeforeAfterCase, Testimonial, FAQItem } from '../types';
import before1 from '../assets/before.jpg';
import after1 from '../assets/after.webp';
import before2 from '../assets/before.jpg';
import after2 from '../assets/after.webp';
import before3 from '../assets/before.jpg';
import after3 from '../assets/after.webp';
import buccalfat from '../assets/buccal fat.png';
import breastagumatation from '../assets/breast agumatation.png';
import rhinoplasty from '../assets/rhinoplasty.png';
import tummytruck from '../assets/tummytruck.png';
import gynecomastia from '../assets/gynecomastia.png';
import liposuction from '../assets/liposuction.png';
import drimg from '../assets/dr-img.png';
import heroimg from '../assets/hero-img.webp'

export const HERO_IMAGE = heroimg;

export const doctorProfile: DoctorProfile = {
  name: 'Dr. Kiran Nerkar',
  title: 'Consultant Plastic, Reconstructive & Aesthetic Surgeon',
  qualifications: ' MBBS,DNB (Plastic Surgery)',
  experienceYears: 16,
  surgeriesCount: 5200,
  bio: [
    'Dr. Kiran Nerkar provides individualized plastic, aesthetic and reconstructive surgical care in Nashik. Each treatment plan is developed after understanding the patient’s concerns, goals, anatomy and medical needs.    '
  ],
  specialties: [
    'Breast Surgery (Augmentation, Lift, Reduction)',
    'High-Definition Liposuction & Body Contouring',
    'Abdominoplasty (Tummy Tuck & Mommy Makeover)',
    'Facial Rejuvenation & Rhinoplasty',
    'Gynecomastia Correction',
    'Reconstructive Microsurgery & Trauma Repair'
  ],
  memberships: [
    'Association of Plastic Surgeons of India (APSI)',
    'Indian Association of Aesthetic Plastic Surgeons (IAAPS)',
    'International Society of Aesthetic Plastic Surgery (ISAPS)',
    'Association of Surgeons of India (ASI)'
  ],
  hospitalAffiliations: [
    'Aakar Aesthetics Day-Care Surgery Center, Nashik',
    'Six Sigma Medicare & Research Center, Nashik',
    'Sahyadri Super Speciality Hospital, Nashik'
  ],
  image: drimg
};

export const treatmentsData: Treatment[] = [
  {
    id: 'tummy-tuck',
    title: 'Abdominoplasty (Tummy Tuck)',
    category: 'body',
    subtitle: 'Restore a firm, flat, and sculpted abdominal contour',
    description: 'Abdominal contouring for selected patients with excess skin and abdominal laxity.',
    image: tummytruck,
    duration: '2.5 - 3.5 Hours',
    anesthesia: 'General Anesthesia',
    recovery: '10 - 14 Days Initial / 4 Weeks Full Activity',
    highlights: [
      'Removes loose, sagging abdominal skin',
      'Repairs and tightens separated muscle wall',
      'Includes umbilicoplasty for a natural belly button',
      'Low-cut incision strategically hidden within bikini line'
    ],
    idealCandidate: [
      'Individuals with persistent lower belly pooch or skin apron',
      'Post-partum mothers seeking abdominal restoration',
      'Mass weight loss patients with excess skin'
    ]
  },
  {
    id: 'breast-augmentation',
    title: 'Breast Augmentation & Reshaping',
    category: 'breast',
    subtitle: 'Enhance volume, symmetry, and youthful upper-pole fullness',
    description: 'Customized breast enhancement using premium cohesive gel silicone implants or autologous fat transfer. Designed to achieve soft, natural feeling results harmonized with your chest wall dimensions.',
    image: breastagumatation,
    duration: '1.5 - 2 Hours',
    anesthesia: 'General Anesthesia',
    recovery: '5 - 7 Days Initial / 3 Weeks Full',
    highlights: [
      'US FDA-approved ergonomic silicone implants',
      'Dual-plane placement technique for natural movement',
      'Concealed infra-mammary or dual incision access',
      'Minimal downtime with rapid recovery protocol'
    ],
    idealCandidate: [
      'Women seeking increased volume or upper pole fullness',
      'Correction of breast asymmetry or volume loss after breastfeeding',
      'Congenital breast development irregularities'
    ]
  },
  {
    id: 'buccal-fat-reduction',
    title: 'Buccal Fat Pad Reduction & Facelift',
    category: 'face',
    subtitle: 'Sculpt defined cheekbones and a contoured lower facial V-shape',
    description: 'Targeted intra-oral procedure removing deep cheek fat pads to highlight natural cheekbone structure and streamline the lower face without any visible external scarring.',
    image: buccalfat,
    duration: '45 - 60 Minutes',
    anesthesia: 'Local Anesthesia with Sedation',
    recovery: '3 - 5 Days',
    highlights: [
      '100% hidden intra-oral incision',
      'Permanent reduction of round "chubby" cheek fullness',
      'Creates elegant hollow beneath malar prominence',
      'Can be seamlessly combined with jawline chin liposuction'
    ],
    idealCandidate: [
      'Patients with persistent round cheeks resistant to weight loss',
      'Desire for a sharper, more chiseled jawline and midface',
      'Good skin elasticity and distinct cheekbone structure'
    ]
  },
  {
    id: 'high-definition-liposuction',
    title: '360° HD Liposuction & Contouring',
    category: 'body',
    subtitle: 'Precision ultrasonic sculpting for athletic body lines',
    description: 'Body contouring for localized fat that may not respond to diet and exercise alone',
    image: liposuction,
    duration: '2 - 3 Hours',
    anesthesia: 'General / Tumescent Local',
    recovery: '5 - 7 Days',
    highlights: [
      'VASER ultrasonic technology tightens skin while melting fat',
      '360-degree waistline narrowing and flank carving',
      'Fat grafting capability to gluteal or breast regions',
      'Micro-incisions under 4mm'
    ],
    idealCandidate: [
      'Individuals near target weight with localized stubborn fat deposits',
      'Seeking sharp waist definition or athletic abdominal contours',
      'Skin with reasonable elasticity'
    ]
  },
  {
    id: 'rhinoplasty',
    title: 'Aesthetic & Functional Rhinoplasty',
    category: 'face',
    subtitle: 'Nasal reshaping for facial balance and improved breathing',
    description: 'Nose reshaping surgery planned according to facial proportions, anatomy and individual goals.',
    image: rhinoplasty,
    duration: '2 - 3 Hours',
    anesthesia: 'General Anesthesia',
    recovery: '7 - 10 Days',
    highlights: [
      'Preservation rhinoplasty techniques maintain structural support',
      'Harmonized with ethnic and individual facial proportions',
      'Internal septal correction for clear airway breathing',
      'Computerized 3D pre-surgical preview'
    ],
    idealCandidate: [
      'Dorsal hump, wide nasal tip, or crooked nasal bridge',
      'Post-traumatic nasal deformity',
      'Obstructed breathing due to deviated septum'
    ]
  },
  {
    id: 'gynecomastia',
    title: 'Gynecomastia (Male Chest Reduction)',
    category: 'reconstructive',
    subtitle: 'Sculpt a firm, flat, masculine chest contour',
    description: 'Treatment for enlarged male breasts based on the underlying cause and individual assessment.',
    image: gynecomastia,
    duration: '1.5 Hours',
    anesthesia: 'General or Local with Sedation',
    recovery: '3 - 5 Days',
    highlights: [
      'Inconspicuous AREOLA-margin incision',
      'Complete glandular removal prevents recurrence',
      'Liposuction feathering for seamless chest contour',
      'Day-care procedure with same-day discharge'
    ],
    idealCandidate: [
      'Men self-conscious about puffy nipples or enlarged chest',
      'Hormonal or weight-related gynecomastia persistent after diet/gym',
      'Stable weight and good skin quality'
    ]
  }
];

export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: 'case-1',
    title: 'Abdominal Contouring & Diastasis Repair',
    category: 'body',
    procedure: 'Full Abdominoplasty with 360 Liposuction',
    age: '34 Years',
    timeframe: '6 Months Post-Op',
    description: 'Patient presented with post-pregnancy skin laxity, rectus abdominis muscle separation, and localized lower belly fat resistant to exercise. Procedure involved tightening the core muscle wall, removing apron skin, and sculpting the waistline.',
    beforeImage: before1,
    afterImage: after1,
    keyOutcomes: [
      'Flattened lower abdominal profile',
      '5.5 cm reduction in waist circumference',
      'Restored core muscle strength',
      'Hidden incision line beneath underwear fold'
    ]
  },
  {
    id: 'case-2',
    title: 'Breast Enhancement & Lift',
    category: 'breast',
    procedure: 'Subpectoral Ergonomic Implant Augmentation',
    age: '29 Years',
    timeframe: '4 Months Post-Op',
    description: 'Patient requested natural volume increase and upper pole fullness following weight loss. Dual-plane placement of 310cc cohesive silicone gel implants produced soft, youthful cleavage with natural motion.',
    beforeImage: before2,
    afterImage: after2,
    keyOutcomes: [
      'Balanced C-cup proportions harmonized with shoulder width',
      'Soft natural palpation and dynamic drop',
      'Concealed infra-mammary crease incision'
    ]
  },
  {
    id: 'case-3',
    title: 'Facial Sculpting & Cheek Definition',
    category: 'face',
    procedure: 'Bilateral Buccal Fat Extraction + Chin Liposuction',
    age: '26 Years',
    timeframe: '3 Months Post-Op',
    description: 'Targeted removal of lower cheek fullness combined with submental fat aspiration created an elongated V-line jaw contour and highlighted natural cheekbones.',
    beforeImage: before3,
    afterImage: after3,
    keyOutcomes: [
      'Defined sub-zygomatic hollow',
      'Sharp jawline definition with zero visible scar',
      'Quick 4-day recovery'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    patientName: 'Pooja S.',
    procedure: 'Mommy Makeover & Tummy Tuck',
    rating: 5,
    comment: 'Dr. Kiran Nerkar is an absolute artist! After twins, I thought my tummy skin would never look the same. Dr. Nerkar explained every detail during consultation. Today, 6 months later, I feel as confident as I did in my 20s. His clinic staff in Nashik is extraordinarily warm and supportive.',
    date: '2 Weeks ago',
    verified: true
  },
  {
    id: '2',
    patientName: 'Rohan K.',
    procedure: 'Gynecomastia Correction',
    rating: 5,
    comment: 'I struggled with chest self-consciousness for 8 years. Surgery with Dr. Nerkar was completely seamless. Discharge happened the very same day, and within a week I was back to desk work. The result is completely flat and natural. Best decision I ever made.',
    date: '1 Month ago',
    verified: true
  },
  {
    id: '3',
    patientName: 'Meenal D.',
    procedure: 'Rhinoplasty & Buccal Fat Reduction',
    rating: 5,
    comment: 'I wanted a subtle nasal refinement that maintained my authentic features. Dr. Kiran listened so patiently. The 3D preview was spot-on. No one can tell I had surgery—everyone just tells me I look rested and glowing!',
    date: '2 Months ago',
    verified: true
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'Is plastic surgery safe?',
    answer: ': Plastic surgery involves risks like any surgical procedure. Safety depends on factors such as the procedure, the patient’s health, proper evaluation, the surgical setting and appropriate post-operative care. A consultation helps determine the risks and suitability for an individual patient.'
  },
  {
    id: 'faq-2',
    category: 'procedure',
    question: 'How do I choose a plastic surgeon in Nashik?',
    answer: 'Check the doctor’s relevant qualifications and experience, understand where the procedure is performed, discuss the procedure and its risks, and make sure your questions are answered clearly. A consultation should help you understand whether the treatment is suitable for you.'
  },
  {
    id: 'faq-3',
    category: 'recovery',
    question: 'What happens during the first plastic surgery consultation?',
    answer: ' The consultation usually includes a discussion about your concerns, goals, relevant medical history, treatment options, expected recovery and the risks associated with the procedure. Recommendations should be based on your individual assessment.'
  },
  {
    id: 'faq-4',
    category: 'cost',
    question: 'How long does recovery take after plastic surgery?',
    answer: 'Recovery varies depending on the procedure and the individual patient. Some procedures may involve a shorter recovery period, while others require more time. Your surgeon can explain the expected recovery and activity restrictions for your specific treatment.'
  },
  {
    id: 'faq-5',
    category: 'general',
    question: 'Will plastic surgery results look natural?',
    answer: 'The goal and treatment approach depend on the individual procedure and the patient’s anatomy. A detailed consultation helps discuss what may be realistically achievable and how the procedure can be planned around individual facial or body proportions.'
  },
  {
    id: 'faq-6',
    category: 'general',
    question: 'How should I prepare for plastic surgery?',
    answer: 'Preparation depends on the procedure and your health. Your surgeon may review your medical history, medications and other relevant factors and provide instructions before surgery. Follow the specific guidance given for your treatment.'
  },
  {
    id: 'faq-7',
    category: 'general',
    question: 'When can I return to work after surgery?',
    answer: 'The timeline depends on the type of procedure, the nature of your work and your individual recovery. Your surgeon can provide more specific guidance after assessing the procedure and your progress.'
  },
  {
    id: 'faq-8',
    category: 'general',
    question: 'How do I book a consultation at Aakar Aesthetics?',
    answer: 'You can contact Aakar Aesthetics by phone, WhatsApp or the enquiry form on this website to request a consultation.'
  }
];

export const CLINIC_INFO = {
  name: 'Aakar Aesthetics',
  doctorName: 'Dr. Kiran Nerkar',
  degrees: 'MBBS,DNB (Plastic Surgery)',
  tagline: 'Crafting Natural Elegance Through Surgical Precision',
  phone: '+91 9890844400',
  whatsapp: '+91 9890844400',
  email: 'info@aakaraesthetics.com',
  address: '406/B, 4th Floor, Sai Square Commercial Complex, Near Suyash Hospital, Mumbai Naka Nashik, Maharashtra',
  hours: 'Mon - Sat: 9:00 AM - 8:00 PM | Sunday: By Appointment',
  googleRating: '4.9',
  reviewsCount: '480+'
};
