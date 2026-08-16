import mongoose, { Schema } from 'mongoose';
import { IProfile, IProject, ISkillCategory, IExperience, IContactMessage } from '../types.js';
import { memoryStore } from '../config/db.js';

// Profile Schema
const ProfileSchema = new Schema<IProfile>({
  name: { type: String, required: true },
  role: { type: String, required: true },
  headline: { type: String, required: true },
  bio: [{ type: String }],
  avatarUrl: { type: String, required: true },
  location: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  githubUrl: { type: String, required: true },
  linkedinUrl: { type: String, required: true },
  twitterUrl: { type: String },
  websiteUrl: { type: String },
  resumeUrl: { type: String },
  availableForHire: { type: Boolean, default: true },
  yearsOfExperience: { type: Number, default: 5 },
  completedProjectsCount: { type: Number, default: 20 },
  satisfiedClientsCount: { type: Number, default: 15 },
  contributionsCount: { type: Number, default: 500 },
  featuredTags: [{ type: String }],
}, { timestamps: true });

// Project Schema
const ProjectSchema = new Schema<IProject>({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  tagline: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  category: { 
    type: String, 
    enum: ['Full-Stack', 'Frontend', 'Backend', 'Cloud & DevOps', 'AI & Data'],
    default: 'Full-Stack' 
  },
  thumbnailUrl: { type: String, required: true },
  demoUrl: { type: String },
  githubUrl: { type: String },
  apiDocsUrl: { type: String },
  technologies: [{ type: String }],
  architectureNotes: { type: String },
  keyFeatures: [{ type: String }],
  metrics: [{ label: String, value: String }],
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  createdAt: { type: String, default: () => new Date().toISOString() },
}, { timestamps: true });

// Skill Category Schema
const SkillCategorySchema = new Schema<ISkillCategory>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  iconName: { type: String, required: true },
  description: { type: String, required: true },
  skills: [{
    name: { type: String, required: true },
    level: { type: Number, min: 1, max: 100, required: true },
    experienceYears: { type: Number, default: 1 },
    badge: { type: String },
    icon: { type: String }
  }]
}, { timestamps: true });

// Experience Schema
const ExperienceSchema = new Schema<IExperience>({
  id: { type: String, required: true, unique: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  companyUrl: { type: String },
  location: { type: String, required: true },
  locationType: { 
    type: String, 
    enum: ['Remote', 'Hybrid', 'On-site'],
    default: 'Remote' 
  },
  startDate: { type: String, required: true },
  endDate: { type: String, default: 'Present' },
  current: { type: Boolean, default: false },
  type: { 
    type: String, 
    enum: ['Work', 'Education', 'Certification'],
    default: 'Work' 
  },
  description: { type: String, required: true },
  achievements: [{ type: String }],
  skillsUsed: [{ type: String }],
  order: { type: Number, default: 0 }
}, { timestamps: true });

// Contact Message Schema
const ContactMessageSchema = new Schema<IContactMessage>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true },
  subject: { type: String, required: true, trim: true, maxlength: 200 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  budget: { type: String },
  timeline: { type: String },
  serviceInterest: { type: String },
  read: { type: Boolean, default: false },
  replied: { type: Boolean, default: false },
  createdAt: { type: String, default: () => new Date().toISOString() },
  ipAddress: { type: String },
  userAgent: { type: String }
}, { timestamps: true });

// Safe Model instantiation (handles hot reload / redefinition)
export const ProfileModel = mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
export const ProjectModel = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
export const SkillCategoryModel = mongoose.models.SkillCategory || mongoose.model<ISkillCategory>('SkillCategory', SkillCategorySchema);
export const ExperienceModel = mongoose.models.Experience || mongoose.model<IExperience>('Experience', ExperienceSchema);
export const ContactMessageModel = mongoose.models.ContactMessage || mongoose.model<IContactMessage>('ContactMessage', ContactMessageSchema);

// Universal Data Access Layer (Repository Pattern)
export const PortfolioRepository = {
  // Profile
  async getProfile(): Promise<IProfile> {
    if (mongoose.connection.readyState === 1) {
      try {
        const doc = await ProfileModel.findOne().lean();
        if (doc) return doc as unknown as IProfile;
      } catch (err) {
        console.warn('Mongo read failed, using memory store:', err);
      }
    }
    return memoryStore.profile;
  },

  async updateProfile(data: Partial<IProfile>): Promise<IProfile> {
    memoryStore.profile = { ...memoryStore.profile, ...data };
    if (mongoose.connection.readyState === 1) {
      try {
        await (ProfileModel as any).findOneAndUpdate({}, memoryStore.profile, { upsert: true, new: true });
      } catch (err) {
        console.warn('Mongo update failed:', err);
      }
    }
    return memoryStore.profile;
  },

  // Projects
  async getProjects(filter?: { category?: string; search?: string; featured?: boolean }): Promise<IProject[]> {
    let list = [...memoryStore.projects];

    if (filter?.category && filter.category !== 'All') {
      list = list.filter(p => p.category.toLowerCase() === filter.category!.toLowerCase());
    }
    if (filter?.featured !== undefined) {
      list = list.filter(p => p.featured === filter.featured);
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.technologies.some(t => t.toLowerCase().includes(q))
      );
    }

    return list.sort((a, b) => a.order - b.order);
  },

  async getProjectById(id: string): Promise<IProject | null> {
    const proj = memoryStore.projects.find(p => p.id === id || p.slug === id);
    return proj || null;
  },

  async createProject(projectData: Omit<IProject, 'id' | 'createdAt'>): Promise<IProject> {
    const newProject: IProject = {
      ...projectData,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString(),
      order: memoryStore.projects.length + 1
    };
    memoryStore.projects.push(newProject);
    return newProject;
  },

  async updateProject(id: string, updates: Partial<IProject>): Promise<IProject | null> {
    const index = memoryStore.projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    memoryStore.projects[index] = { ...memoryStore.projects[index], ...updates };
    return memoryStore.projects[index];
  },

  async deleteProject(id: string): Promise<boolean> {
    const index = memoryStore.projects.findIndex(p => p.id === id);
    if (index === -1) return false;
    memoryStore.projects.splice(index, 1);
    return true;
  },

  // Skills
  async getSkills(): Promise<ISkillCategory[]> {
    return memoryStore.skills;
  },

  async addSkillCategory(category: ISkillCategory): Promise<ISkillCategory> {
    memoryStore.skills.push(category);
    return category;
  },

  async updateSkillCategory(id: string, updates: Partial<ISkillCategory>): Promise<ISkillCategory | null> {
    const index = memoryStore.skills.findIndex(s => s.id === id);
    if (index === -1) return null;
    memoryStore.skills[index] = { ...memoryStore.skills[index], ...updates };
    return memoryStore.skills[index];
  },

  // Experience
  async getExperience(): Promise<IExperience[]> {
    return memoryStore.experiences.sort((a, b) => a.order - b.order);
  },

  async createExperience(exp: Omit<IExperience, 'id'>): Promise<IExperience> {
    const newExp: IExperience = {
      ...exp,
      id: `exp-${Date.now()}`,
    };
    memoryStore.experiences.push(newExp);
    return newExp;
  },

  async updateExperience(id: string, updates: Partial<IExperience>): Promise<IExperience | null> {
    const index = memoryStore.experiences.findIndex(e => e.id === id);
    if (index === -1) return null;
    memoryStore.experiences[index] = { ...memoryStore.experiences[index], ...updates };
    return memoryStore.experiences[index];
  },

  async deleteExperience(id: string): Promise<boolean> {
    const index = memoryStore.experiences.findIndex(e => e.id === id);
    if (index === -1) return false;
    memoryStore.experiences.splice(index, 1);
    return true;
  },

  // Messages
  async getMessages(): Promise<IContactMessage[]> {
    return [...memoryStore.messages].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async createMessage(msgData: Omit<IContactMessage, 'id' | 'read' | 'replied' | 'createdAt'>): Promise<IContactMessage> {
    const newMsg: IContactMessage = {
      ...msgData,
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      read: false,
      replied: false,
      createdAt: new Date().toISOString()
    };
    memoryStore.messages.unshift(newMsg);
    memoryStore.analytics.contactSubmissions += 1;
    return newMsg;
  },

  async markMessageRead(id: string): Promise<IContactMessage | null> {
    const msg = memoryStore.messages.find(m => m.id === id);
    if (!msg) return null;
    msg.read = true;
    return msg;
  },

  async deleteMessage(id: string): Promise<boolean> {
    const idx = memoryStore.messages.findIndex(m => m.id === id);
    if (idx === -1) return false;
    memoryStore.messages.splice(idx, 1);
    return true;
  },

  // Analytics
  async getAnalytics() {
    return memoryStore.analytics;
  },

  async recordAnalyticsEvent(type: 'view' | 'resume' | 'projectClick' | 'apiCall', projectId?: string) {
    if (type === 'view') memoryStore.analytics.views += 1;
    if (type === 'resume') memoryStore.analytics.resumeDownloads += 1;
    if (type === 'apiCall') memoryStore.analytics.apiCalls += 1;
    if (type === 'projectClick' && projectId) {
      memoryStore.analytics.projectClicks[projectId] = (memoryStore.analytics.projectClicks[projectId] || 0) + 1;
    }
    memoryStore.analytics.lastUpdated = new Date().toISOString();
    return memoryStore.analytics;
  },

  // Reset/Seed
  async resetAll(): Promise<void> {
    memoryStore.resetToDefaults();
  }
};
