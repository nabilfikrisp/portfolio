export interface WorkRole {
  title: string;
  date: string;
  /** Optional label rendered above the role, such as a promotion note. */
  label?: string;
  description: string;
  descriptionList: string[];
}

export interface WorkExperience {
  id: string;
  imageUrl: string;
  title: string;
  company: string;
  employmentType: string;
  date: string;
  description: string;
  location?: string;
  stack?: readonly string[];
  workLink?: string;
  companyLink?: string;
  descriptionList: string[];
  /** Role history for employers with more than one role. */
  roles?: readonly WorkRole[];
  /** Company-level work that is not tied to a single role period. */
  selectedWork?: {
    heading?: string;
    items: readonly string[];
  };
}

export interface EducationHistory {
  imageUrl: string;
  title: string;
  institute: string;
  date: string;
  detail?: string;
}

export interface Credential {
  title: string;
  issuer: string;
  date: string;
  href: string;
}
