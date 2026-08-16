export interface Profile {
  id?: string;
  name: string;
  role: string;
  headline: string;
  bio: string[];
  avatarUrl: string;
  location: string;
  email: string;
  phone?: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl?: string;
  websiteUrl?: string;
  resumeUrl?: string;
  availableForHire: boolean;
  yearsOfExperience: number;
  completedProjectsCount: number;
  satisfiedClientsCount: number;
  contributionsCount: number;
  featuredTags: string[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'AI & Data';
  thumbnailUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  apiDocsUrl?: string;
  technologies: string[];
  architectureNotes?: string;
  keyFeatures: string[];
  metrics?: { label: string; value: string }[];
  featured: boolean;
  order: number;
  createdAt: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: number;
    experienceYears: number;
    badge?: string;
    icon?: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  locationType: 'Remote' | 'Hybrid' | 'On-site';
  startDate: string;
  endDate: string;
  current: boolean;
  type: 'Work' | 'Education' | 'Certification';
  description: string;
  achievements: string[];
  skillsUsed: string[];
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  budget?: string;
  timeline?: string;
  serviceInterest?: string;
  read: boolean;
  replied: boolean;
  createdAt: string;
  ipAddress?: string;
}

export interface DatabaseStatus {
  connected: boolean;
  type: string;
  databaseName: string;
  host?: string;
  documentCounts: {
    profiles: number;
    projects: number;
    skills: number;
    experiences: number;
    messages: number;
  };
  lastHealthCheck: string;
}

export interface HealthInfo {
  status: string;
  version: string;
  environment: string;
  timestamp: string;
  database: DatabaseStatus;
  endpoints: { method: string; path: string; description: string }[];
}

export interface AnalyticsData {
  views: number;
  resumeDownloads: number;
  projectClicks: Record<string, number>;
  contactSubmissions: number;
  apiCalls: number;
  lastUpdated: string;
}
