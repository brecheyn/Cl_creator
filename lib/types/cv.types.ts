export interface CvIdentity {
  name: string;
  email: string;
  phone?: string;
  title?: string;
  location?: string;
}

export interface CvExperience {
  company: string;
  role: string;
  startDate?: string;
  endDate?: string;
  achievements: string[];
}

export interface CvEducation {
  institution: string;
  degree: string;
  field?: string;
  year?: string;
}

export interface CvJson {
  identity: CvIdentity;
  skills: string[];
  experience: CvExperience[];
  education: CvEducation[];
  summary?: string;
}
