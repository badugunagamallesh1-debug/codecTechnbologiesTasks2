import { Profile, Project, SkillCategory, Experience, ContactMessage, HealthInfo, AnalyticsData } from '../types';

const API_BASE = '/api';

export const api = {
  // Health & Info
  async getHealth(): Promise<HealthInfo> {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error(`Health check failed: ${res.statusText}`);
    return res.json();
  },

  async seedDatabase(): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/seed`, { method: 'POST' });
    if (!res.ok) throw new Error('Database reset failed');
    return res.json();
  },

  // Profile
  async getProfile(): Promise<Profile> {
    const res = await fetch(`${API_BASE}/profile`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to load profile');
    return json.data;
  },

  async updateProfile(updates: Partial<Profile>): Promise<Profile> {
    const res = await fetch(`${API_BASE}/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update profile');
    return json.data;
  },

  // Projects
  async getProjects(params?: { category?: string; search?: string; featured?: boolean }): Promise<Project[]> {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'All') query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.featured !== undefined) query.set('featured', String(params.featured));

    const url = `${API_BASE}/projects${query.toString() ? `?${query.toString()}` : ''}`;
    const res = await fetch(url);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to load projects');
    return json.data;
  },

  async getProjectById(id: string): Promise<Project> {
    const res = await fetch(`${API_BASE}/projects/${id}`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Project not found');
    return json.data;
  },

  async createProject(project: Partial<Project>): Promise<Project> {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to create project');
    return json.data;
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update project');
    return json.data;
  },

  async deleteProject(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to delete project');
  },

  // Skills
  async getSkills(): Promise<SkillCategory[]> {
    const res = await fetch(`${API_BASE}/skills`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to load skills');
    return json.data;
  },

  // Experience
  async getExperience(): Promise<Experience[]> {
    const res = await fetch(`${API_BASE}/experience`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to load experience');
    return json.data;
  },

  // Contact
  async submitContact(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
    budget?: string;
    timeline?: string;
    serviceInterest?: string;
  }): Promise<{
    success: boolean;
    message: string;
    data: {
      messageId: string;
      createdAt: string;
      emailDispatch: {
        success: boolean;
        messageId: string;
        service: string;
        recipient: string;
        subject: string;
        logMessage: string;
      };
    };
  }> {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      const errorMsg = json.errors ? json.errors.join(' ') : (json.message || 'Failed to send message');
      throw new Error(errorMsg);
    }
    return json;
  },

  // Messages (Admin)
  async getMessages(): Promise<ContactMessage[]> {
    const res = await fetch(`${API_BASE}/messages`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to fetch messages');
    return json.data;
  },

  async markMessageRead(id: string): Promise<ContactMessage> {
    const res = await fetch(`${API_BASE}/messages/${id}/read`, { method: 'PATCH' });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update message');
    return json.data;
  },

  async deleteMessage(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/messages/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to delete message');
  },

  // Analytics
  async getAnalytics(): Promise<AnalyticsData> {
    const res = await fetch(`${API_BASE}/analytics`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Failed to fetch analytics');
    return json.data;
  },

  async trackEvent(type: 'view' | 'resume' | 'projectClick' | 'apiCall', projectId?: string): Promise<void> {
    try {
      await fetch(`${API_BASE}/analytics/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, projectId }),
      });
    } catch {
      // Non-blocking tracking
    }
  }
};
