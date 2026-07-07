export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  courseName: string;
  response?: string;
}

export interface Faculty {
  id: string;
  name: string;
  role: string;
  qualification: string;
  image: string;
}

export interface Institute {
  id: string;
  name: string;
  logo: string;
  rating: number;
  reviewsCount: number;
  location: string;
  type: 'University' | 'College' | 'Coaching Center' | 'Language School' | 'Online Academy' | 'Vocational';
  banner: string;
  description: string;
  coursesCount: number;
  established: number;
  studentsCount: number;
  feesRange: string;
  tags: string[];
  approved: boolean;
  gallery: string[];
  faculty: Faculty[];
  reviews: Review[];
  featured?: boolean;
}

export interface Course {
  id: string;
  instituteId: string;
  title: string;
  duration: string;
  fees: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  delivery: 'On-Campus' | 'Online' | 'Hybrid';
  category: string;
  description: string;
  seats: number;
  rating: number;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: string;
  deadline: string;
  eligibility: string;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  instituteName: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
}

export interface Application {
  id: string;
  studentName: string;
  studentEmail: string;
  instituteId: string;
  instituteName: string;
  courseId: string;
  courseName: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'In Review';
  dateSubmitted: string;
  docsUploaded: string[];
  remarks?: string;
}

export type UserRole = 'PUBLIC' | 'STUDENT' | 'INSTITUTE' | 'ADMIN';
