import { Institute, Review, NagalandDistrict, EducationUpdate, StandaloneScholarship, SkillCategory } from '../types';
import imperialCover from '../assets/images/imperial.jpg';

export const NAGALAND_DISTRICTS: NagalandDistrict[] = [
  {
    id: 'dist-kohima',
    name: 'Kohima',
    majorTowns: ['Kohima City', 'Jotsoma', 'Meriema'],
    instituteCount: 15,
    popularSkills: ['NPSC Coaching', 'UPSC Coaching', 'NSSB Coaching', 'Typing', 'Computer Basics'],
    description: 'The capital district of Nagaland, home to premier coaching centres and skill development institutes.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'dist-dimapur',
    name: 'Dimapur',
    majorTowns: ['Dimapur Town', 'Purana Bazar', 'Chumukedima Border'],
    instituteCount: 22,
    popularSkills: ['Tally & GST', 'Web Development', 'Hardware & Networking', 'Banking Coaching', 'Graphic Design'],
    description: 'Commercial hub of Nagaland with a high concentration of IT training centres and vocational institutes.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'dist-chumoukedima',
    name: 'Chümoukedima',
    majorTowns: ['Chümoukedima', 'Medziphema', 'Seethiekema', 'Virgin Town'],
    instituteCount: 12,
    popularSkills: ['Welding', 'Automotive Repair', 'Tailoring', 'Carpentry', 'Digital Marketing'],
    description: 'A growing district offering various technical and industrial training opportunities.',
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'dist-mokokchung',
    name: 'Mokokchung',
    majorTowns: ['Mokokchung Town', 'Mangkolemba', 'Tuli'],
    instituteCount: 8,
    popularSkills: ['NPSC Coaching', 'Computer Basics', 'Language Training', 'Beauty & Wellness'],
    description: 'Cultural center of Nagaland featuring several coaching centers and vocational institutes.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cat-coaching',
    name: 'Competitive Exam Coaching',
    category: 'Competitive Exam Coaching',
    description: 'Preparation for NPSC, UPSC, NSSB, SSC, Banking, and other government competitive exams.',
    popularInstitutesCount: 18
  },
  {
    id: 'cat-computer',
    name: 'Computer & IT',
    category: 'Computer & IT',
    description: 'Courses in programming, web development, DCA, PGDCA, hardware, and networking.',
    popularInstitutesCount: 25
  },
  {
    id: 'cat-technical',
    name: 'Technical & Industrial (ITI)',
    category: 'Technical & Industrial',
    description: 'Trades such as welding, plumbing, electrician, automotive repair, and carpentry.',
    popularInstitutesCount: 10
  },
  {
    id: 'cat-professional',
    name: 'Professional Training',
    category: 'Professional Training',
    description: 'Training in Tally, GST, digital marketing, graphic design, and video editing.',
    popularInstitutesCount: 15
  },
  {
    id: 'cat-skill',
    name: 'Vocational & Skill Development',
    category: 'Skill Development',
    description: 'Training in beauty & wellness, tailoring, hospitality, aviation, and culinary arts.',
    popularInstitutesCount: 12
  },
  {
    id: 'cat-language',
    name: 'Language & Communication',
    category: 'Language & Communication',
    description: 'Spoken English, IELTS, TOEFL, Korean, and Japanese language classes.',
    popularInstitutesCount: 8
  }
];

const _INSTITUTES: any[] = [
  {
    id: 'inst-imperial',
    name: 'Imperial Coaching Centre',
    shortName: 'Imperial',
    logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=200&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
    description: 'One of the leading competitive exam coaching centres in Nagaland. Imperial Coaching Centre has a proven track record of producing top rankers in NPSC, NSSB, and various other state and central government examinations. We provide comprehensive study materials, experienced faculty, and regular mock tests.',
    district: 'Kohima',
    city: 'Kohima',
    state: 'Nagaland',
    type: 'Coaching Centre',
    govtPrivate: 'Private',
    rating: 4.7,
    reviewCount: 124,
    minFees: 15000,
    maxFees: 45000,
    skills: ['NPSC', 'NSSB', 'UPSC', 'Banking', 'SSC'],
    coursesList: [
      { id: 'c1', name: 'NPSC Prelims + Mains Foundation', duration: '1 Year', fee: 45000, eligibility: 'Graduate', certification: 'Institute Certificate' },
      { id: 'c2', name: 'NSSB Clerical Coaching', duration: '6 Months', fee: 20000, eligibility: '12th Pass', certification: 'Institute Certificate' },
      { id: 'c3', name: 'Banking PO/Clerk Crash Course', duration: '3 Months', fee: 15000, eligibility: 'Graduate', certification: 'Institute Certificate' }
    ],
    facilities: ['Library', 'Air-Conditioned Classrooms', 'Online Mock Tests'],
    hostelAvailable: false,
    studyMode: ['Offline', 'Hybrid'],
    website: 'https://imperialcoaching.example.com',
    phone: '+91 98765 43210',
    email: 'info@imperialcoaching.example.com',
    establishedYear: 2012,
    certification: 'Registered under Govt. of Nagaland',
    isDemoData: true,
    featured: true,
    coordinates: { lat: 25.6747, lng: 94.1086 },
    faqs: [
      { question: 'Do you provide study materials?', answer: 'Yes, comprehensive study materials are included in the course fee.' },
      { question: 'Is there any discount for economically weaker sections?', answer: 'Yes, we have scholarship tests every year.' }
    ]
  },
  {
    id: 'inst-dimapur-computer',
    name: 'Dimapur Institute of Technology',
    shortName: 'DIT',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
    description: 'Dimapur Institute of Technology offers high-quality IT education and professional training. We specialize in software development, accounting software, and computer basics, preparing students for the modern digital workforce.',
    district: 'Dimapur',
    city: 'Dimapur',
    state: 'Nagaland',
    type: 'Computer Institute',
    govtPrivate: 'Private',
    rating: 4.5,
    reviewCount: 89,
    minFees: 5000,
    maxFees: 35000,
    skills: ['Tally & GST', 'Web Development', 'DCA', 'PGDCA', 'Graphic Design'],
    coursesList: [
      { id: 'c1', name: 'Post Graduate Diploma in Computer Applications (PGDCA)', duration: '1 Year', fee: 25000, eligibility: 'Graduate', certification: 'NIELIT' },
      { id: 'c2', name: 'Diploma in Computer Applications (DCA)', duration: '6 Months', fee: 12000, eligibility: '10th Pass', certification: 'NIELIT' },
      { id: 'c3', name: 'Tally Prime with GST', duration: '3 Months', fee: 8000, eligibility: '12th Pass', certification: 'Tally Education' },
      { id: 'c4', name: 'Full Stack Web Development', duration: '6 Months', fee: 35000, eligibility: '12th Pass', certification: 'Institute Certificate' }
    ],
    facilities: ['Computer Lab', 'High-Speed Internet', 'Placement Assistance'],
    hostelAvailable: false,
    studyMode: ['Offline', 'Online'],
    website: 'https://ditdimapur.example.com',
    phone: '+91 87654 32109',
    email: 'contact@ditdimapur.example.com',
    establishedYear: 2015,
    certification: 'ISO 9001:2015 Certified, NIELIT Accredited',
    isDemoData: true,
    featured: true,
    coordinates: { lat: 25.9060, lng: 93.7275 },
    faqs: [
      { question: 'Do you provide job placement?', answer: 'Yes, we provide 100% placement assistance for our Web Development and PGDCA students.' },
      { question: 'Are the computers provided or do I bring my own?', answer: 'We have fully equipped computer labs for all students.' }
    ]
  },
  {
    id: 'inst-iti-kohima',
    name: 'Government Industrial Training Institute',
    shortName: 'ITI Kohima',
    logo: 'https://images.unsplash.com/photo-1503945438517-f65904a52ce6?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&auto=format&fit=crop&q=80',
    description: 'Government ITI Kohima is the premier institution for technical and vocational training in Nagaland under the Directorate of Employment, Skill Development & Entrepreneurship. We provide NCVT certified trades.',
    district: 'Kohima',
    city: 'Kohima',
    state: 'Nagaland',
    type: 'ITI',
    govtPrivate: 'Government',
    rating: 4.2,
    reviewCount: 56,
    minFees: 1500,
    maxFees: 5000,
    skills: ['Electrician', 'Plumbing', 'Welding', 'COPA', 'Carpentry', 'Mechanic Motor Vehicle'],
    coursesList: [
      { id: 'c1', name: 'Electrician', duration: '2 Years', fee: 3000, eligibility: '10th Pass', certification: 'NCVT' },
      { id: 'c2', name: 'Computer Operator and Programming Assistant (COPA)', duration: '1 Year', fee: 2000, eligibility: '10th Pass', certification: 'NCVT' },
      { id: 'c3', name: 'Mechanic Motor Vehicle', duration: '2 Years', fee: 3500, eligibility: '10th Pass', certification: 'NCVT' },
      { id: 'c4', name: 'Welder', duration: '1 Year', fee: 2500, eligibility: '8th Pass', certification: 'NCVT' }
    ],
    facilities: ['Workshops', 'Library', 'Hostel for Boys'],
    hostelAvailable: true,
    studyMode: ['Offline'],
    website: 'https://itikohima.example.com',
    phone: '+91 76543 21098',
    email: 'principaliti-koh@gov.in',
    establishedYear: 1980,
    certification: 'NCVT / DGT Affiliated',
    isDemoData: true,
    coordinates: { lat: 25.6660, lng: 94.1000 },
    faqs: [
      { question: 'Is there a hostel facility?', answer: 'Yes, we have limited hostel seats available for boys on a merit basis.' },
      { question: 'What is the admission process?', answer: 'Admission is based on academic marks and an interview process conducted in July every year.' }
    ]
  },
  {
    id: 'inst-skill-hub',
    name: 'Naga Skill Development Hub',
    shortName: 'Skill Hub',
    logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&auto=format&fit=crop&q=80',
    description: 'Naga Skill Development Hub is focused on empowering youth with employable skills in hospitality, aviation, and beauty & wellness. We partner with national brands for placement.',
    district: 'Dimapur',
    city: 'Dimapur',
    state: 'Nagaland',
    type: 'Skill Development Centre',
    govtPrivate: 'Private',
    rating: 4.8,
    reviewCount: 112,
    minFees: 15000,
    maxFees: 85000,
    skills: ['Aviation & Hospitality', 'Beauty & Wellness', 'Retail Management', 'Spoken English'],
    coursesList: [
      { id: 'c1', name: 'Diploma in Aviation & Hospitality Management', duration: '1 Year', fee: 85000, eligibility: '12th Pass', certification: 'NSDC' },
      { id: 'c2', name: 'Advanced Course in Cosmetology', duration: '6 Months', fee: 45000, eligibility: '10th Pass', certification: 'NSDC' },
      { id: 'c3', name: 'Certificate in Retail Management', duration: '3 Months', fee: 15000, eligibility: '12th Pass', certification: 'NSDC' }
    ],
    facilities: ['Mock Aircraft Cabin', 'Beauty Salon Lab', 'Placement Cell'],
    hostelAvailable: true,
    studyMode: ['Offline'],
    website: 'https://nagaskillhub.example.com',
    phone: '+91 65432 10987',
    email: 'info@nagaskillhub.example.com',
    establishedYear: 2018,
    certification: 'NSDC Training Partner',
    isDemoData: true,
    coordinates: { lat: 25.9100, lng: 93.7300 },
    faqs: [
      { question: 'Do you guarantee jobs?', answer: 'We guarantee 100% interview opportunities with top airlines and hotels.' }
    ]
  },
  {
    id: 'inst-mokokchung-academy',
    name: 'Mokokchung Career Academy',
    shortName: 'MCA',
    logo: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&auto=format&fit=crop&q=80',
    description: 'Providing top-notch coaching for NPSC and SSC in Mokokchung. We focus on small batch sizes and personalized attention.',
    district: 'Mokokchung',
    city: 'Mokokchung',
    state: 'Nagaland',
    type: 'Coaching Centre',
    govtPrivate: 'Private',
    rating: 4.4,
    reviewCount: 45,
    minFees: 12000,
    maxFees: 35000,
    skills: ['NPSC', 'SSC', 'NSSB', 'Maths Tutorial'],
    coursesList: [
      { id: 'c1', name: 'NPSC Prelims Batch', duration: '6 Months', fee: 25000, eligibility: 'Graduate', certification: 'Institute Certificate' },
      { id: 'c2', name: 'NSSB Group C Coaching', duration: '4 Months', fee: 15000, eligibility: '12th Pass', certification: 'Institute Certificate' }
    ],
    facilities: ['Library', 'Study Room'],
    hostelAvailable: false,
    studyMode: ['Offline'],
    website: 'https://mcacademymkg.example.com',
    phone: '+91 94360 12345',
    email: 'mca@example.com',
    establishedYear: 2016,
    certification: 'Registered',
    isDemoData: true,
    coordinates: { lat: 26.3312, lng: 94.5284 },
    faqs: []
  },
  {
    id: 'inst-english-zone',
    name: 'The English Zone',
    shortName: 'English Zone',
    logo: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1200&auto=format&fit=crop&q=80',
    description: 'Your gateway to global communication. We specialize in IELTS, TOEFL, spoken English, and personality development.',
    district: 'Kohima',
    city: 'Kohima',
    state: 'Nagaland',
    type: 'Training Institute',
    govtPrivate: 'Private',
    rating: 4.9,
    reviewCount: 67,
    minFees: 5000,
    maxFees: 18000,
    skills: ['IELTS', 'TOEFL', 'Spoken English', 'Personality Development'],
    coursesList: [
      { id: 'c1', name: 'IELTS Preparation Course', duration: '2 Months', fee: 10000, eligibility: '12th Pass', certification: 'Course Completion' },
      { id: 'c2', name: 'Spoken English (Beginner to Pro)', duration: '3 Months', fee: 5000, eligibility: 'None', certification: 'Course Completion' }
    ],
    facilities: ['Language Lab', 'Mock Tests', 'Library'],
    hostelAvailable: false,
    studyMode: ['Offline', 'Online'],
    website: 'https://englishzone.example.com',
    phone: '+91 89740 00000',
    email: 'info@englishzone.example.com',
    establishedYear: 2019,
    certification: 'British Council Partner',
    isDemoData: true,
    coordinates: { lat: 25.6700, lng: 94.1000 },
    faqs: []
  }
];

export const INSTITUTES: Institute[] = _INSTITUTES.map(inst => ({
  ...inst,
  popularCourses: inst.coursesList.map((c: any) => c.name)
}));

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    instituteId: 'inst-imperial',
    studentName: 'Along Ao',
    rating: 5,
    date: '2023-11-15',
    course: 'NPSC Prelims + Mains Foundation',
    reviewText: 'The faculty here is amazing. The study materials provided are strictly according to the syllabus. I cleared my prelims thanks to their guidance.',
    helpfulCount: 24,
    verifiedStudent: true
  },
  {
    id: 'r2',
    instituteId: 'inst-dimapur-computer',
    studentName: 'Kevi Zhimomi',
    rating: 4,
    date: '2024-02-10',
    course: 'Tally Prime with GST',
    reviewText: 'Good institute for learning Tally. The practical sessions are very helpful. Labs are well-maintained.',
    helpfulCount: 12,
    verifiedStudent: true
  },
  {
    id: 'r3',
    instituteId: 'inst-skill-hub',
    studentName: 'Nungshi',
    rating: 5,
    date: '2023-12-05',
    course: 'Diploma in Aviation',
    reviewText: 'Best place if you want to join the aviation industry. They helped me get placed in Indigo Airlines.',
    helpfulCount: 45,
    verifiedStudent: true
  }
];

export const EDUCATION_UPDATES: EducationUpdate[] = [
  {
    id: 'eu1',
    title: 'NPSC 2024 Exam Notification Released',
    category: 'News',
    date: '2024-04-15',
    summary: 'The Nagaland Public Service Commission has released the notification for the NCS, NPS, and Allied Services Examination 2024.',
    source: 'NPSC Official Website',
    isImportant: true,
    linkUrl: 'https://npsc.nagaland.gov.in'
  },
  {
    id: 'eu2',
    title: 'Free Skill Training for Unemployed Youth',
    category: 'Admission',
    date: '2024-04-10',
    summary: 'The Department of Skill Development is offering free short-term courses in tailoring and masonry across all ITIs.',
    source: 'Directorate of Employment, Skill Development & Entrepreneurship',
    isImportant: true
  }
];

export const SCHOLARSHIPS: StandaloneScholarship[] = [
  {
    id: 'sch1',
    title: 'Chief Minister\'s Meritorious Scholarship Fellowship',
    category: 'Merit',
    provider: 'Government of Nagaland',
    amount: '₹50,000 per annum',
    eligibility: 'Top 50 rank holders in HSLC/HSSLC examination pursuing higher technical or professional courses.',
    deadline: '2024-08-31',
    description: 'Financial assistance to meritorious students of Nagaland to pursue higher and professional studies.',
    applicationMode: 'Online Portal',
    officialPortalUrl: 'https://scholarship.nagaland.gov.in'
  },
  {
    id: 'sch2',
    title: 'Post Matric Scholarship for ST Students',
    category: 'Government',
    provider: 'Ministry of Tribal Affairs',
    amount: 'Variable (Maintenance allowance + Fee reimbursement)',
    eligibility: 'ST students of Nagaland whose family income is less than ₹2.5 Lakhs per annum.',
    deadline: '2024-10-31',
    description: 'Centrally sponsored scheme to provide financial assistance to ST students studying at post matriculation or post-secondary stage.',
    applicationMode: 'Online Portal',
    officialPortalUrl: 'https://scholarships.gov.in'
  }
];

export const USERS: import('../types').User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@thepath.com',
    role: 'admin',
    savedInstituteIds: []
  },
  {
    id: 'u2',
    name: 'Student User',
    email: 'student@example.com',
    role: 'student',
    savedInstituteIds: ['inst-imperial']
  }
];

export const SEARCH_STATS: import('../types').SearchStat[] = [
  { id: 's1', searchTerm: 'NPSC', count: 120, category: 'coaching', lastSearched: '2024-04-10' },
  { id: 's2', searchTerm: 'Tally', count: 85, category: 'computer', lastSearched: '2024-04-12' },
  { id: 's3', searchTerm: 'Aviation', count: 45, category: 'skill', lastSearched: '2024-04-09' }
];
