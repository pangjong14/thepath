export type InstituteType = 
  | 'Coaching Centre'
  | 'Training Institute'
  | 'Computer Institute'
  | 'Skill Development Centre'
  | 'ITI'
  | 'Polytechnic'
  | 'Vocational Centre'
  | 'Professional Training Centre' | 'Private' | 'Government' | 'Semi-Government' | 'Vocational';

export type StudyMode = 'Offline' | 'Online' | 'Hybrid';
export type GovtPrivate = 'Government' | 'Private' | 'Semi-Government';

export interface ScholarshipInfo {
  title?: string;
  name?: string;
  provider?: string;
  description: string;
  eligibility?: string;
  amount?: string;
}

export interface CourseOffering {
  id: string;
  name: string;
  duration: string; // e.g., "6 Months", "1 Year"
  fee?: number; // in INR
  annualFee?: number;
  seats?: number;
  eligibility: string;
  certification?: string; // e.g. "NSDC", "State Govt", "Private"
  degreeLevel?: string;
}

export interface Facility {
  name: string;
  iconName: string; // Lucide icon key or name
  description?: string;
}

export interface Review {
  id: string;
  instituteId: string;
  studentName: string;
  avatarUrl?: string;
  rating: number; // 1 to 5
  date: string;
  course: string;
  reviewText: string;
  helpfulCount: number;
  verifiedStudent: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface PlacementStat {
  year: string;
  placementRate: number; // percentage
  avgPackage?: string;
  topRecruiters?: string[];
}

export interface Institute {
  id: string;
  name: string;
  shortName?: string;
  logo: string;
  coverImage: string;
  description: string;
  district: string;
  city: string;
  state: string;
  type: InstituteType;
  govtPrivate: GovtPrivate;
  rating: number;
  reviewCount: number;
  minFees: number; // lowest course fee
  maxFees: number; // highest course fee
  skills: string[]; // List of skills taught
  coursesList: CourseOffering[];
  popularCourses: string[];
  facilities: string[];
  hostelAvailable: boolean;
  studyMode: StudyMode | StudyMode[]; // Offline, Online, Hybrid
  website: string;
  phone: string;
  email: string;
  establishedYear: number;
  certification: string; // Verification/Certification details
  degreeLevel?: string;
  isDemoData?: boolean;
  featured?: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
  faqs: FAQ[];
}

export interface SkillCategory {
  id: string;
  name: string;
  category: 'Competitive Exam Coaching' | 'Computer & IT' | 'Skill Development' | 'Technical & Industrial' | 'Professional Training' | 'Language & Communication';
  description: string;
  popularInstitutesCount: number;
}

export interface NagalandDistrict {
  id: string;
  name: string;
  majorTowns: string[];
  instituteCount: number;
  popularSkills: string[];
  description: string;
  image?: string;
}

export interface EducationUpdate {
  id: string;
  title: string;
  category: 'Admission' | 'Scholarship' | 'Exam Result' | 'Counseling' | 'News';
  date: string;
  summary: string;
  source: string;
  isImportant?: boolean;
  linkUrl?: string;
}

export interface FilterState {
  query: string;
  district: string;
  skill: string;
  instituteType: string;
  minFees: number;
  maxFees: number;
  minRating: number;
  govtPrivate: 'All' | 'Government' | 'Private';
  studyMode: 'All' | 'Offline' | 'Online' | 'Hybrid';
  certification: 'All' | 'Certified Only';
  duration: 'All' | 'Short-term' | 'Long-term';
  sortBy: 'relevance' | 'highestRated' | 'mostPopular' | 'lowestFee' | 'newest';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  savedInstituteIds: string[];
  avatarUrl?: string;
}

export interface RecommendationQuiz {
  skill: string;
  preferredDistrict: string;
  maxBudget: number;
  studyMode: 'Offline' | 'Online' | 'Hybrid' | 'Any';
  timeCommitment: string;
  certificationRequired: boolean;
  competitiveExam: boolean;
  currentQualification: string;
}

export interface RecommendationResult {
  institute: Institute;
  score: number; // percentage match
  matchReasons: string[];
}

export type ScholarshipCategory = 'Government' | 'State' | 'Merit' | 'Need-Based' | 'Institute';

export interface StandaloneScholarship {
  id: string;
  title: string;
  category: ScholarshipCategory;
  provider: string;
  amount: string;
  eligibility: string;
  deadline: string;
  description: string;
  applicationMode: 'Online Portal' | 'Offline Submission' | 'Institute Recommendation';
  officialPortalUrl?: string;
  isDemoData?: boolean;
}

export interface SearchStat {
  id: string;
  searchTerm: string;
  count: number;
  category: string;
  lastSearched: string;
}


