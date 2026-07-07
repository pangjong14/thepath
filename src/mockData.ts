import { Institute, Course, Scholarship, Event, BlogPost, Application } from './types';

export const mockInstitutes: Institute[] = [
  {
    id: 'inst-1',
    name: 'Kohima Institute of Civil Services (KICS)',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.9,
    reviewsCount: 184,
    location: 'Kohima, Nagaland, India',
    type: 'Coaching Center',
    banner: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200&h=400',
    description: 'KICS is Nagaland’s premier training academy dedicated to NPSC (Nagaland Public Service Commission) and UPSC examinations, offering guidance by seasoned officers, extensive library resources, and standard simulated exam sessions.',
    coursesCount: 2,
    established: 2015,
    studentsCount: 1850,
    feesRange: '₹15,000 - ₹55,000 / Course',
    tags: ['NPSC Specialist', 'State Rankers', 'Study Library', 'Daily Mocks'],
    approved: true,
    featured: true,
    gallery: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600'
    ],
    faculty: [
      { id: 'f-1', name: 'Shri Kezhalelhou Solo', role: 'Chief Coordinator & GS Faculty', qualification: 'M.A. Public Admin, JNU (Ex-NPSC Officer)', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150' },
      { id: 'f-2', name: 'Smt. Areni Lotha', role: 'Naga History & Sociology Expert', qualification: 'Ph.D. in Northeast Studies, DU', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150' }
    ],
    reviews: [
      { id: 'rev-1', userName: 'Vezokho Vero', userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100', rating: 5, comment: 'The intensive focus on Nagaland GK and answer-writing sessions made all the difference in my NPSC preparation.', date: '2026-06-15', courseName: 'NPSC & UPSC Civil Services Comprehensive Coaching' },
      { id: 'rev-2', userName: 'Imnatiba Jamir', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100', rating: 5, comment: 'Affordable structure and amazing mock interviews conducted by actual retired bureaucrats from Nagaland.', date: '2026-07-02', courseName: 'NPSC Prelims Crash Course' }
    ]
  },
  {
    id: 'inst-2',
    name: 'Dimapur IT & Coding Academy',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.8,
    reviewsCount: 112,
    location: 'Dimapur, Nagaland, India',
    type: 'Vocational',
    banner: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200&h=400',
    description: 'A leading tech skill development institute in Dimapur specializing in React, TypeScript, database engineering, and UI designs. We focus on launching careers in national and global tech startups.',
    coursesCount: 2,
    established: 2018,
    studentsCount: 940,
    feesRange: '₹12,000 - ₹35,000 / Program',
    tags: ['Hands-on Tech', '100% Practical Labs', 'Placement Support'],
    approved: true,
    featured: true,
    gallery: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600'
    ],
    faculty: [
      { id: 'f-3', name: 'Daniel Aye', role: 'Full-Stack Instructor', qualification: 'B.Tech IT, NIT Nagaland (Ex-Software Engineer)', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150' }
    ],
    reviews: [
      { id: 'rev-3', userName: 'Sentisangla Ao', userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100', rating: 5, comment: 'Transformed my career! Went from zero computer knowledge to landing a remote junior React developer role.', date: '2026-05-18', courseName: 'Full-Stack Web Development BootCamp' }
    ]
  },
  {
    id: 'inst-3',
    name: 'Chümoukedima Aviation & Hospitality Academy',
    logo: 'https://images.unsplash.com/photo-1512413313929-a41b6d53037a?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.7,
    reviewsCount: 54,
    location: 'Chümoukedima, Nagaland, India',
    type: 'Vocational',
    banner: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1200&h=400',
    description: 'Professional aviation cabin crew, flight dispatcher ground staff, and high-end global hospitality training academy preparing Nagaland youth for global airport and airline job profiles.',
    coursesCount: 1,
    established: 2021,
    studentsCount: 320,
    feesRange: '₹40,000 - ₹80,000 / Yr',
    tags: ['Aviation Certified', 'Grooming Labs', 'National Placement'],
    approved: true,
    featured: false,
    gallery: [
      'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=600'
    ],
    faculty: [
      { id: 'f-4', name: 'Zonimong Lotha', role: 'Aviation Lead Coach', qualification: '12 Years Cabin Crew Executive, IndiGo', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150' }
    ],
    reviews: [
      { id: 'rev-4', userName: 'Ketholeno Angami', userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100', rating: 4, comment: 'The aviation grooming and communications classes boost confidence like nothing else.', date: '2026-04-12', courseName: 'Diploma in Aviation Cabin Crew & Luxury Hospitality' }
    ]
  },
  {
    id: 'inst-4',
    name: 'Naga Language & Cultural Coaching Academy',
    logo: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.6,
    reviewsCount: 42,
    location: 'Kohima, Nagaland, India',
    type: 'Language School',
    banner: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1200&h=400',
    description: 'A specialized linguistic and cultural coaching academy focused on promoting and training in local Naga dialects like Tenyidie, Ao, and Lotha, preparing students for cultural research and translation posts.',
    coursesCount: 1,
    established: 2012,
    studentsCount: 220,
    feesRange: '₹5,000 - ₹12,000 / Course',
    tags: ['Traditional Dialects', 'Certified Tutors', 'Cultural Seminars'],
    approved: true,
    featured: false,
    gallery: [],
    faculty: [
      { id: 'f-5', name: 'Dr. Vizovono Elizabeth', role: 'Dialectologist Coordinator', qualification: 'Ph.D. in Linguistics, NEHU', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150' }
    ],
    reviews: []
  },
  {
    id: 'inst-5',
    name: 'Mokokchung Technical Skills Center',
    logo: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.5,
    reviewsCount: 30,
    location: 'Mokokchung, Nagaland, India',
    type: 'Vocational',
    banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200&h=400',
    description: 'Providing vocational trade skills in Mokokchung, including smart grid electronics, automotive troubleshooting, solar installations, and organic farm technology training.',
    coursesCount: 1,
    established: 2019,
    studentsCount: 180,
    feesRange: '₹10,000 - ₹25,000 / Course',
    tags: ['Hands-on Trade', 'Govt Subsidized', 'Self-Employment Focus'],
    approved: false, // For testing pending approvals page
    gallery: [],
    faculty: [
      { id: 'f-6', name: 'Imliyapang Kichu', role: 'Senior Electrical Trainer', qualification: 'Diploma in Electrical Engineering, Mokokchung Poly', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150' }
    ],
    reviews: []
  }
];

export const mockCourses: Course[] = [
  {
    id: 'c-1',
    instituteId: 'inst-1',
    title: 'NPSC & UPSC Civil Services Comprehensive Coaching',
    duration: '12 Months',
    fees: 52000,
    level: 'Advanced',
    delivery: 'On-Campus',
    category: 'Civil Services',
    description: 'Comprehensive general studies, Nagaland polity, tribal histories, and mock exams for preliminary and main stages of the state civil services.',
    seats: 120,
    rating: 4.9
  },
  {
    id: 'c-2',
    instituteId: 'inst-1',
    title: 'NPSC Prelims Crash Course',
    duration: '3 Months',
    fees: 18000,
    level: 'Intermediate',
    delivery: 'Hybrid',
    category: 'Civil Services',
    description: 'High-intensity prep course containing 15 test series, standard GK materials, state budget highlights, and target mock questionnaire audits.',
    seats: 80,
    rating: 4.8
  },
  {
    id: 'c-3',
    instituteId: 'inst-2',
    title: 'Full-Stack Web Development BootCamp',
    duration: '6 Months',
    fees: 28000,
    level: 'Beginner',
    delivery: 'On-Campus',
    category: 'Computer Science & IT',
    description: 'Learn modern programming in HTML/CSS, JavaScript, React, Node.js, and build 6 functional real-world portfolio capstones.',
    seats: 30,
    rating: 4.9
  },
  {
    id: 'c-4',
    instituteId: 'inst-2',
    title: 'IT Hardware & Network Essentials',
    duration: '3 Months',
    fees: 12000,
    level: 'Beginner',
    delivery: 'On-Campus',
    category: 'Computer Science & IT',
    description: 'Hands-on training in local network troubleshooting, hardware maintenance, router configurations, and server installations.',
    seats: 40,
    rating: 4.6
  },
  {
    id: 'c-5',
    instituteId: 'inst-3',
    title: 'Diploma in Aviation Cabin Crew & Luxury Hospitality',
    duration: '12 Months',
    fees: 65000,
    level: 'All Levels',
    delivery: 'On-Campus',
    category: 'Aviation & Hospitality',
    description: 'Industry-standard grooming, communication, mock flight cabin handling, safety drills, and global reservation systems certification.',
    seats: 50,
    rating: 4.7
  },
  {
    id: 'c-6',
    instituteId: 'inst-4',
    title: 'Advanced Tenyidie & Naga Literature Coaching',
    duration: '4 Months',
    fees: 8500,
    level: 'Intermediate',
    delivery: 'On-Campus',
    category: 'Languages',
    description: 'Deep dive into standard Tenyidie syntax, linguistic compositions, translation guidelines, and oral literature research.',
    seats: 25,
    rating: 4.8
  }
];

export const mockScholarships: Scholarship[] = []; // Explicitly cleared/removed as per instruction

export const mockEvents: Event[] = [
  {
    id: 'evt-1',
    title: 'NPSC Crack-the-Exam Open Seminar',
    instituteName: 'Kohima Institute of Civil Services (KICS)',
    date: '2026-08-15',
    time: '11:00 - 14:00 IST',
    location: 'Capital Convention Center, Kohima',
    description: 'A free open-to-all seminar with NPSC rank-holders sharing standard state general knowledge tips and effective mains answer formulation formulas.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'evt-2',
    title: 'Dimapur IT & App Development Hackathon',
    instituteName: 'Dimapur IT & Coding Academy',
    date: '2026-09-02',
    time: '09:00 - 18:00 IST',
    location: 'Dimapur Academy IT Wing',
    description: 'Build functional web or mobile apps addressing localized municipal or public utility issues in Nagaland. Open to all coding enthusiasts and novices.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600'
  }
];

export const mockBlogs: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Preparing for NPSC: Tips to Excel in Nagaland General Studies',
    author: 'Smt. Areni Lotha',
    date: '2026-07-01',
    category: 'Exam Guidance',
    readTime: '6 min read',
    excerpt: 'State GK holds crucial marks in NPSC. Discover which historical records, tribal treaties, and state budgets you must review sequentially.',
    content: 'Mastering Nagaland GK requires structured study of Hornbill festival summaries, the 16-point agreement, local mountain topography (like Mt. Saramati), and historical Naga national conventions. Make sure to review the latest state financial statements and census indicators carefully.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'blog-2',
    title: 'Why Tech Skills Are the Future of Remote Work in Northeast India',
    author: 'Daniel Aye',
    date: '2026-07-04',
    category: 'Industry Trends',
    readTime: '8 min read',
    excerpt: 'How satellite broadband and modern programming skills are enabling youths in Kohima and Dimapur to work for global software firms remotely.',
    content: 'Internet connectivity is no longer a major bottleneck. By acquiring verified skills in React, NodeJS, and cloud infrastructures, local Northeast engineers can easily clear remote hiring stages for tech companies in Bengaluru, Singapore, or the US, while enjoying life back home.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600'
  }
];

export const initialApplications: Application[] = [
  {
    id: 'app-101',
    studentName: 'Alex Mercer',
    studentEmail: 'student@thepath.edu',
    instituteId: 'inst-1',
    instituteName: 'Kohima Institute of Civil Services (KICS)',
    courseId: 'c-1',
    courseName: 'NPSC & UPSC Civil Services Comprehensive Coaching',
    status: 'Pending',
    dateSubmitted: '2026-07-02',
    docsUploaded: ['Academic_Transcript.pdf', 'Statement_of_Purpose.pdf'],
    remarks: 'Awaiting high school board marksheet verification.'
  },
  {
    id: 'app-102',
    studentName: 'Alex Mercer',
    studentEmail: 'student@thepath.edu',
    instituteId: 'inst-2',
    instituteName: 'Dimapur IT & Coding Academy',
    courseId: 'c-3',
    courseName: 'Full-Stack Web Development BootCamp',
    status: 'Approved',
    dateSubmitted: '2026-06-25',
    docsUploaded: ['Alex_Github_Profile.pdf'],
    remarks: 'Congratulations! Your slot is confirmed. Morning batches commence August 1st.'
  }
];
