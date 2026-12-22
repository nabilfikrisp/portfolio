export interface WorkExperience {
  imageUrl: string;
  title: string;
  company: string;
  employmentType: string;
  date: string;
  description: string;
  workLink?: string;
  companyLink?: string;
  descriptionList: string[];
}

export interface EducationHistory {
  imageUrl: string;
  title: string;
  institute: string;
  date: string;
}
