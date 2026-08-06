export type Candidate = {
  id: string;
  code: string;
  firstName: string;
  city: string;
  jobTitle: string;
  workType: "دوام كامل" | "دوام جزئي" | "عن بعد";
  gender?: "ذكر" | "أنثى";
  experienceYears: number;
  degree: string;
  expectedSalary: number;
  skills: string[];
  languages: string[];
  email: string;
  phone: string;
  cvUrl?: string;
  status: "متاح" | "قيد المراجعة" | "غير متاح";
  updatedAt: string;
};

export type SearchCriteria = {
  jobTitle: string;
  city: string;
  workType: string;
  gender: string;
  experienceYears: number;
  degree: string;
  maxSalary: number;
  skills: string[];
  headcount: number;
};

export type MatchResult = Candidate & {
  score: number;
  reasons: string[];
  gaps: string[];
};
