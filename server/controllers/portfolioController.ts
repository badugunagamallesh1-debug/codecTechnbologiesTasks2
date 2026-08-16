import { Request, Response } from 'express';
import { PortfolioRepository } from '../models/portfolioModels.js';
import { getDatabaseStatus } from '../config/db.js';
import { emailService } from '../services/emailService.js';

// Simple in-memory rate limiting map for contact submissions
const ipRequestTimestamps: Map<string, number[]> = new Map();

function checkRateLimit(ip: string, maxRequests = 5, windowMs = 60000): boolean {
  const now = Date.now();
  const timestamps = ipRequestTimestamps.get(ip) || [];
  const validTimestamps = timestamps.filter(ts => now - ts < windowMs);
  
  if (validTimestamps.length >= maxRequests) {
    return false; // Rate limit exceeded
  }
  
  validTimestamps.push(now);
  ipRequestTimestamps.set(ip, validTimestamps);
  return true;
}

export const PortfolioController = {
  // System Health & Info
  async getHealth(req: Request, res: Response) {
    try {
      const dbStatus = getDatabaseStatus();
      await PortfolioRepository.recordAnalyticsEvent('apiCall');
      return res.status(200).json({
        status: 'ok',
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        timestamp: new Date().toISOString(),
        database: dbStatus,
        endpoints: [
          { method: 'GET', path: '/api/profile', description: 'Fetch engineer profile details' },
          { method: 'PUT', path: '/api/profile', description: 'Update profile information' },
          { method: 'GET', path: '/api/projects', description: 'List portfolio projects (supports ?category=&search=&featured=)' },
          { method: 'GET', path: '/api/projects/:id', description: 'Get specific project by ID or slug' },
          { method: 'POST', path: '/api/projects', description: 'Create new project' },
          { method: 'PUT', path: '/api/projects/:id', description: 'Update project' },
          { method: 'DELETE', path: '/api/projects/:id', description: 'Delete project' },
          { method: 'GET', path: '/api/skills', description: 'List categorized technical skills' },
          { method: 'GET', path: '/api/experience', description: 'List career history & education' },
          { method: 'POST', path: '/api/contact', description: 'Submit contact message (with email dispatch & DB storage)' },
          { method: 'GET', path: '/api/messages', description: 'List received contact messages' },
          { method: 'GET', path: '/api/analytics', description: 'Get portfolio views & metrics' },
          { method: 'POST', path: '/api/analytics/track', description: 'Track user interaction event' },
          { method: 'POST', path: '/api/seed', description: 'Reset database to rich seed dataset' }
        ]
      });
    } catch (error) {
      return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
  },

  // Profile Controller
  async getProfile(req: Request, res: Response) {
    try {
      const profile = await PortfolioRepository.getProfile();
      await PortfolioRepository.recordAnalyticsEvent('apiCall');
      return res.status(200).json({ success: true, data: profile });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to retrieve profile', error: (error as Error).message });
    }
  },

  async updateProfile(req: Request, res: Response) {
    try {
      const updates = req.body;
      if (!updates || typeof updates !== 'object') {
        return res.status(400).json({ success: false, message: 'Invalid payload' });
      }
      const updatedProfile = await PortfolioRepository.updateProfile(updates);
      return res.status(200).json({ success: true, message: 'Profile updated successfully', data: updatedProfile });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to update profile', error: (error as Error).message });
    }
  },

  // Projects Controller
  async getProjects(req: Request, res: Response) {
    try {
      const { category, search, featured } = req.query;
      const projects = await PortfolioRepository.getProjects({
        category: category as string,
        search: search as string,
        featured: featured !== undefined ? featured === 'true' : undefined
      });
      await PortfolioRepository.recordAnalyticsEvent('apiCall');
      return res.status(200).json({ 
        success: true, 
        count: projects.length, 
        data: projects 
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to fetch projects', error: (error as Error).message });
    }
  },

  async getProjectById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const project = await PortfolioRepository.getProjectById(id);
      if (!project) {
        return res.status(404).json({ success: false, message: `Project with identifier '${id}' not found` });
      }
      await PortfolioRepository.recordAnalyticsEvent('projectClick', project.id);
      return res.status(200).json({ success: true, data: project });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to fetch project', error: (error as Error).message });
    }
  },

  async createProject(req: Request, res: Response) {
    try {
      const { title, tagline, description, category, thumbnailUrl, technologies, keyFeatures } = req.body;

      if (!title || !description || !thumbnailUrl) {
        return res.status(400).json({ 
          success: false, 
          message: 'Validation failed: title, description, and thumbnailUrl are required' 
        });
      }

      const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const newProject = await PortfolioRepository.createProject({
        title,
        slug,
        tagline: tagline || title,
        description,
        longDescription: req.body.longDescription || description,
        category: category || 'Full-Stack',
        thumbnailUrl,
        demoUrl: req.body.demoUrl,
        githubUrl: req.body.githubUrl,
        apiDocsUrl: req.body.apiDocsUrl,
        technologies: Array.isArray(technologies) ? technologies : ['TypeScript', 'Node.js'],
        architectureNotes: req.body.architectureNotes || 'Standard layered MVC architecture',
        keyFeatures: Array.isArray(keyFeatures) ? keyFeatures : [description],
        metrics: req.body.metrics || [],
        featured: req.body.featured || false,
        order: req.body.order || 99
      });

      return res.status(201).json({ success: true, message: 'Project created successfully', data: newProject });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to create project', error: (error as Error).message });
    }
  },

  async updateProject(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updated = await PortfolioRepository.updateProject(id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      return res.status(200).json({ success: true, message: 'Project updated successfully', data: updated });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to update project', error: (error as Error).message });
    }
  },

  async deleteProject(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const success = await PortfolioRepository.deleteProject(id);
      if (!success) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      return res.status(200).json({ success: true, message: 'Project deleted successfully' });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to delete project', error: (error as Error).message });
    }
  },

  // Skills Controller
  async getSkills(req: Request, res: Response) {
    try {
      const skills = await PortfolioRepository.getSkills();
      await PortfolioRepository.recordAnalyticsEvent('apiCall');
      return res.status(200).json({ success: true, data: skills });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to fetch skills', error: (error as Error).message });
    }
  },

  // Experience Controller
  async getExperience(req: Request, res: Response) {
    try {
      const experiences = await PortfolioRepository.getExperience();
      await PortfolioRepository.recordAnalyticsEvent('apiCall');
      return res.status(200).json({ success: true, data: experiences });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to fetch experience', error: (error as Error).message });
    }
  },

  // Contact & Email Controller
  async submitContact(req: Request, res: Response) {
    try {
      const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
      
      // Rate limit check
      if (!checkRateLimit(ip)) {
        return res.status(429).json({ 
          success: false, 
          message: 'Too many messages submitted from this IP. Please wait a minute before trying again.' 
        });
      }

      const { name, email, subject, message, budget, timeline, serviceInterest } = req.body;

      // Backend Input Validation
      const errors: string[] = [];

      if (!name || typeof name !== 'string' || name.trim().length < 2) {
        errors.push('Name must be at least 2 characters.');
      }
      if (name && name.length > 100) {
        errors.push('Name cannot exceed 100 characters.');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
        errors.push('A valid email address is required.');
      }

      if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
        errors.push('Subject must be at least 3 characters.');
      }

      if (!message || typeof message !== 'string' || message.trim().length < 10) {
        errors.push('Message must be at least 10 characters.');
      }
      if (message && message.length > 5000) {
        errors.push('Message cannot exceed 5000 characters.');
      }

      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed on submitted contact form',
          errors
        });
      }

      // Save to Database via Repository
      const savedMessage = await PortfolioRepository.createMessage({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim(),
        budget: budget ? String(budget).trim() : undefined,
        timeline: timeline ? String(timeline).trim() : undefined,
        serviceInterest: serviceInterest ? String(serviceInterest).trim() : undefined,
        ipAddress: ip,
        userAgent: req.headers['user-agent']
      });

      // Dispatch Email Notification via Server-Side Service
      const emailResult = await emailService.sendContactNotification(savedMessage);

      return res.status(201).json({
        success: true,
        message: 'Thank you! Your message has been received, stored securely in the database, and dispatched to the engineer.',
        data: {
          messageId: savedMessage.id,
          createdAt: savedMessage.createdAt,
          emailDispatch: emailResult
        }
      });
    } catch (error) {
      return res.status(500).json({ 
        success: false, 
        message: 'Failed to process contact submission', 
        error: (error as Error).message 
      });
    }
  },

  // Messages Management (Admin)
  async getMessages(req: Request, res: Response) {
    try {
      const messages = await PortfolioRepository.getMessages();
      return res.status(200).json({ success: true, count: messages.length, data: messages });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to fetch messages', error: (error as Error).message });
    }
  },

  async markMessageRead(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const msg = await PortfolioRepository.markMessageRead(id);
      if (!msg) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }
      return res.status(200).json({ success: true, data: msg });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to update message', error: (error as Error).message });
    }
  },

  async deleteMessage(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const success = await PortfolioRepository.deleteMessage(id);
      if (!success) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }
      return res.status(200).json({ success: true, message: 'Message deleted' });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to delete message', error: (error as Error).message });
    }
  },

  // Analytics Controller
  async getAnalytics(req: Request, res: Response) {
    try {
      const stats = await PortfolioRepository.getAnalytics();
      return res.status(200).json({ success: true, data: stats });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to get analytics', error: (error as Error).message });
    }
  },

  async trackEvent(req: Request, res: Response) {
    try {
      const { type, projectId } = req.body;
      if (!type) {
        return res.status(400).json({ success: false, message: 'Event type is required' });
      }
      const updated = await PortfolioRepository.recordAnalyticsEvent(type, projectId);
      return res.status(200).json({ success: true, data: updated });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to track event', error: (error as Error).message });
    }
  },

  // Seed / Reset
  async seedDatabase(req: Request, res: Response) {
    try {
      await PortfolioRepository.resetAll();
      return res.status(200).json({
        success: true,
        message: 'Portfolio database successfully reset and populated with seed dataset.',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Failed to seed database', error: (error as Error).message });
    }
  }
};
