import mongoose from 'mongoose';
import { initialProfile, initialProjects, initialSkills, initialExperiences, initialMessages, initialAnalytics } from '../data/seedData.js';
import { IProfile, IProject, ISkillCategory, IExperience, IContactMessage, IAnalytics } from '../types.js';

export interface IDatabaseStatus {
  connected: boolean;
  type: 'MongoDB Atlas / Local' | 'Resilient In-Memory Engine';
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

// In-Memory Database Store (Mirror of MongoDB Collections)
export class InMemoryStore {
  profile: IProfile = { ...initialProfile };
  projects: IProject[] = JSON.parse(JSON.stringify(initialProjects));
  skills: ISkillCategory[] = JSON.parse(JSON.stringify(initialSkills));
  experiences: IExperience[] = JSON.parse(JSON.stringify(initialExperiences));
  messages: IContactMessage[] = JSON.parse(JSON.stringify(initialMessages));
  analytics: IAnalytics = JSON.parse(JSON.stringify(initialAnalytics));

  resetToDefaults() {
    this.profile = { ...initialProfile };
    this.projects = JSON.parse(JSON.stringify(initialProjects));
    this.skills = JSON.parse(JSON.stringify(initialSkills));
    this.experiences = JSON.parse(JSON.stringify(initialExperiences));
    this.messages = JSON.parse(JSON.stringify(initialMessages));
    this.analytics = JSON.parse(JSON.stringify(initialAnalytics));
  }
}

export const memoryStore = new InMemoryStore();

let isMongoConnected = false;
let mongoHost = '';

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.trim() === '') {
    console.log('[Database] No MONGODB_URI provided in environment. Running on high-performance In-Memory Document Store.');
    isMongoConnected = false;
    return;
  }

  try {
    console.log('[Database] Connecting to MongoDB Atlas...');
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    mongoHost = conn.connection.host || 'MongoDB Host';
    console.log(`[Database] MongoDB Connected successfully to host: ${mongoHost}`);
  } catch (error) {
    console.warn('[Database] MongoDB connection attempt failed. Falling back gracefully to resilient In-Memory Store.', (error as Error).message);
    isMongoConnected = false;
  }
}

export function getDatabaseStatus(): IDatabaseStatus {
  return {
    connected: true,
    type: isMongoConnected ? 'MongoDB Atlas / Local' : 'Resilient In-Memory Engine',
    databaseName: isMongoConnected ? (mongoose.connection.name || 'portfolio') : 'in-memory-portfolio-db',
    host: isMongoConnected ? mongoHost : 'localhost/in-memory',
    documentCounts: {
      profiles: 1,
      projects: memoryStore.projects.length,
      skills: memoryStore.skills.length,
      experiences: memoryStore.experiences.length,
      messages: memoryStore.messages.length,
    },
    lastHealthCheck: new Date().toISOString(),
  };
}
