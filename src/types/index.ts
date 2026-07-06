/**
 * Shared domain types. These mirror the PostgreSQL schema 1:1 so API
 * responses can be typed without a separate mapping layer. Feature-specific
 * types (e.g. a form's field shape) belong in that feature's own folder,
 * not here.
 */

export type UUID = string;
export type ISODateString = string;

export type InstituteType =
  | "university"
  | "college"
  | "skill_centre"
  | "vocational_institute"
  | "online_platform";

export type OwnershipType = "government" | "private" | "public_private" | "autonomous";

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
}

export interface Institute {
  id: UUID;
  slug: string;
  name: string;
  type: InstituteType;
  ownership: OwnershipType;
  shortDescription: string;
  description: string;
  logoUrl?: string;
  coverImageUrl?: string;
  galleryUrls: string[];
  address: Address;
  establishedYear?: number;
  accreditations: string[];
  rating: number;
  reviewCount: number;
  hasHostel: boolean;
  hasScholarships: boolean;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Course {
  id: UUID;
  slug: string;
  instituteId: UUID;
  name: string;
  level: "certificate" | "diploma" | "undergraduate" | "postgraduate" | "doctorate";
  durationMonths: number;
  feeAmount: number;
  feeCurrency: string;
  description: string;
  eligibility: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Scholarship {
  id: UUID;
  slug: string;
  title: string;
  provider: string;
  amount: number;
  currency: string;
  eligibility: string;
  applicationDeadline: ISODateString;
  description: string;
  applyUrl?: string;
  createdAt: ISODateString;
}

export interface Review {
  id: UUID;
  instituteId: UUID;
  userId: UUID;
  userDisplayName: string;
  rating: number;
  title: string;
  body: string;
  createdAt: ISODateString;
}

export interface UserProfile {
  id: UUID;
  fullName: string;
  email: string;
  avatarUrl?: string;
  role: "student" | "admin" | "moderator";
  savedInstituteIds: UUID[];
  createdAt: ISODateString;
}

export interface PaginatedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  fieldErrors?: Record<string, string>;
}
