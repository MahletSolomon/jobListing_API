export interface PaymentOption {
  currency: string;
  paymentType: string;
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  idealCandidate: string[];
  categories: string[];
  opType: string;
  status: string;
  startDate: string;
  endDate: string;
  deadline: string;
  datePosted: string;
  location: string[];
  requiredSkills: string[];
  whenAndWhere: string;
  createdBy: string;
  orgID: string;
  orgName: string;
  logoUrl: string;
  applicantsCount: number;
  viewsCount: number;
  isBookmarked: boolean;
  isRolling: boolean;
  orgPrimaryPhone: string;
  orgEmail: string;
  perksAndBenefits: string[];
  questions: string[] | null;
  isPaid: boolean;
  averageRating: number;
  totalReviews: number;
  engagementType: string;
  paymentOption: PaymentOption;
}

export type JobPosting = Opportunity;