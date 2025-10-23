export enum Role {
  JobSeeker = 'JOB_SEEKER',
  JobProvider = 'JOB_PROVIDER',
  Admin = 'ADMIN',
}

export enum JobType {
  FullTime = 'Full-time',
  Internship = 'Internship',
  Contract = 'Contract',
  PartTime = 'Part-time',
}

export enum JobCategory {
  Medical = 'Medical',
  IT = 'IT',
  Education = 'Education',
  Construction = 'Construction',
  Hospitality = 'Hospitality',
  Sales = 'Sales',
  Government = 'Government',
  Others = 'Others',
}

export interface Job {
  id: string;
  title: string;
  location: string;
  skills: string[];
  salaryRange: string;
  description: string;
  companyName: string;
  jobType: JobType;
  postedAt: Date;
  category: JobCategory;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  expectedSalary: string;
  email: string;
  resume: File;
  currentLocation: string;
  applicantIconUrl: string;
  appliedAt: Date;
}

export interface ResumeExperience {
  id:string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ResumeEducation {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn: string;
  summary: string;
  skills: string[];
  experiences: ResumeExperience[];
  educations: ResumeEducation[];
}

export interface JobSeekerProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
}

export interface JobProviderProfile {
  companyName: string;
  contactPerson: string;
  contactEmail: string;
  companyDescription: string;
}