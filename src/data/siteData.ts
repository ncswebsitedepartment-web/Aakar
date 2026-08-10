import { DoctorProfile, Treatment, BeforeAfterCase, Testimonial, FAQItem } from '../types';
import before1 from '../static/before1.jpeg';
import after1 from '../static/after1.jpeg';
import buccalfat from '../static/buccal fat.png';
import breastagumatation from '../static/breast agumatation.png';
import rhinoplasty from '../static/rhinoplasty.png';
import tummytruck from '../static/tummytruck.png';
import gynecomastia from '../static/gynecomastia.png';
import liposuction from '../static/liposuction.png';
import drimg from '../static/dr-img.webp';

export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida/AP1WRLvsogH_VMmDe0RH7e2cvVp4YCoiXSqYT8nicHUakEKp0MUffXExta_aGzh5rWJRODVj1xVHa9CMCPOCmi92v-OWzGVDeK8-VnD1E5CdEWx907nOHECu1blPWkiAmx3j8dsJMJS1XvbzaILIi_fn9Nk6qI6Y6xTAzPeJpRr0Qt1QzPWSd_r3o0_X3wcQrDmqj9Hb6dpAe_4A5t3NmI12EzhdsgdNzxUaZ6sJJk0eKYHuOstL7v_sBE80uBY';

export const doctorProfile: DoctorProfile = {
  name: 'Dr. Kiran Nerkar',
  title: 'Consultant Plastic, Reconstructive & Aesthetic Surgeon',
  qualifications: 'M.Ch. (Plastic Surgery), MS (General Surgery), DNB, MBBS',
  experienceYears: 16,
  surgeriesCount: 5200,
  bio: [
    'Dr. Kiran Nerkar is a premier board-certified plastic and cosmetic surgeon practicing in Nashik, Maharashtra. With over 16 years of dedicated surgical excellence, Dr. Nerkar has built a reputation for achieving natural-looking, harmonized aesthetic results.',
    'Trained at top national medical institutes and international centers of cosmetic surgical innovation, he combines refined technical precision with an artistic eye tailored to each patient\'s unique anatomical proportions.',
    'At Aakar Aesthetics, Dr. Nerkar personally oversees every aspect of patient care—from individual consultation and meticulous pre-operative planning to advanced surgical execution and attentive post-operative recovery.'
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
    description: 'Abdominoplasty removes excess skin and stubborn fat deposits from the middle and lower abdomen while tightening weakened abdominal wall muscles (diastasis recti). Ideal following pregnancy or significant weight loss.',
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
    description: 'Advanced VASER-assisted and power-assisted liposuction targeting deep and superficial fat layers around the waist, flank, back, and thighs to highlight muscle definition.',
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
    description: 'Precision nose surgery modifying bony and cartilaginous structures to refine the tip, smooth dorsal bumps, narrow nostrils, or correct deviated septums.',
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
    description: 'Surgical excision of enlarged glandular breast tissue combined with liposuction to eliminate excess chest fat in men, restoring confidence in fitted clothing.',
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
    beforeImage: 'https://lh3.googleusercontent.com/aida/AP1WRLshifKlFc8CnDJu9dZUoL81ZwYFfZua6X7KxolhC-zfhO7lE4TeuJOAlDmwzvbqtQb-JWS8_NjsLbqu4ccINCezkDcYc8BnJ91ndNYjdypS5vpYgI3rb8K_1zwKWQ-453_3eh87HFYfbxtrQGXqwUA3PnpxnYTa44OWtjaVxc5SXDlhB_2BvMgotIEQ-b1g1kUY-6ddlG05FNj0PEWADnwo4Q5ZEtwKHa6Q6Qvx_-Wv8iVe_p-YLtLHkGU',
    afterImage: 'https://lh3.googleusercontent.com/aida/AP1WRLshifKlFc8CnDJu9dZUoL81ZwYFfZua6X7KxolhC-zfhO7lE4TeuJOAlDmwzvbqtQb-JWS8_NjsLbqu4ccINCezkDcYc8BnJ91ndNYjdypS5vpYgI3rb8K_1zwKWQ-453_3eh87HFYfbxtrQGXqwUA3PnpxnYTa44OWtjaVxc5SXDlhB_2BvMgotIEQ-b1g1kUY-6ddlG05FNj0PEWADnwo4Q5ZEtwKHa6Q6Qvx_-Wv8iVe_p-YLtLHkGU',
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
    beforeImage: 'https://lh3.googleusercontent.com/aida/AP1WRLvryRbbUkz0vpR5YWlscq2tgnJ59JwvI69-JAh13f5wxTBpIlFH-4j_ucIzrCgfLE2HiDYi9CdrVuLsCqzRTftCFjA8GGn0WOfY-7zLOqNDg7htk0kG2E6eQX8tdQBLLdfcy8J-5u7eUt-6iz_Am0InUq_KeUKBJyUr7Kl3sgkB9qVEyVVtWPefUqeT5JbyaBU8UhoF3oOMYvkYNTidJPDthRU0BvmdIZw1-yq1B7yiWt4ZPj1pPv8xlVo',
    afterImage: 'https://lh3.googleusercontent.com/aida/AP1WRLvryRbbUkz0vpR5YWlscq2tgnJ59JwvI69-JAh13f5wxTBpIlFH-4j_ucIzrCgfLE2HiDYi9CdrVuLsCqzRTftCFjA8GGn0WOfY-7zLOqNDg7htk0kG2E6eQX8tdQBLLdfcy8J-5u7eUt-6iz_Am0InUq_KeUKBJyUr7Kl3sgkB9qVEyVVtWPefUqeT5JbyaBU8UhoF3oOMYvkYNTidJPDthRU0BvmdIZw1-yq1B7yiWt4ZPj1pPv8xlVo',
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
    question: 'How do I know if I am a suitable candidate for cosmetic surgery?',
    answer: 'Ideal candidates are adults in overall good physical health, non-smokers (or willing to stop before and after surgery), maintaining a stable body weight, and possessing realistic expectations regarding what surgical techniques can achieve.'
  },
  {
    id: 'faq-2',
    category: 'procedure',
    question: 'Where are the surgical procedures performed?',
    answer: 'Surgeries are performed at Aakar Aesthetics State-of-the-Art Day-Care Surgical Suite or leading tertiary accredited partner hospitals in Nashik (like Sahyadri Hospital), equipped with ultra-clean laminar flow operating theaters and dedicated recovery staff.'
  },
  {
    id: 'faq-3',
    category: 'recovery',
    question: 'What is the typical recovery timeline for body contouring or tummy tuck?',
    answer: 'Most patients return to light daily activities and office work within 7 to 10 days. Compression garments are worn for 4-6 weeks to optimize skin retraction. Strenuous exercise or heavy lifting can usually be resumed at 4 to 6 weeks.'
  },
  {
    id: 'faq-4',
    category: 'cost',
    question: 'How much does plastic surgery cost in Nashik?',
    answer: 'Surgical costs vary depending on the procedure complexity, specialized equipment (like VASER or implants), and facility tier. During your private consultation with Dr. Kiran Nerkar, you will receive an itemized, transparent cost estimate with no hidden fees.'
  },
  {
    id: 'faq-5',
    category: 'general',
    question: 'Will surgical scars be noticeable?',
    answer: 'Plastic surgeons excel in placing incisions within natural skin folds, hair lines, or swimsuit boundaries. Dr. Nerkar utilizes precise multi-layer closure techniques and provides customized scar management therapies (silicone gels, laser) for discreet healing.'
  }
];

export const CLINIC_INFO = {
  name: 'Aakar Aesthetics',
  doctorName: 'Dr. Kiran Nerkar',
  degrees: 'M.Ch. (Plastic Surgery), MS, DNB',
  tagline: 'Crafting Natural Elegance Through Surgical Precision',
  phone: '+91 98220 12345',
  whatsapp: '919822012345',
  email: 'info@aakaraesthetics.com',
  address: 'Aakar Aesthetics & Cosmetic Surgery Center, 2nd Floor, City Center Mall Road, Above HDFC Bank, College Road, Nashik, Maharashtra 422005',
  hours: 'Mon - Sat: 10:00 AM - 7:30 PM | Sunday: By Appointment',
  googleRating: '4.9',
  reviewsCount: '480+'
};
