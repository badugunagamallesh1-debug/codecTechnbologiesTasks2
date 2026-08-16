import { Router } from 'express';
import { PortfolioController } from '../controllers/portfolioController.js';

export const apiRouter = Router();

// Health & System Info
apiRouter.get('/health', PortfolioController.getHealth);
apiRouter.post('/seed', PortfolioController.seedDatabase);

// Profile
apiRouter.get('/profile', PortfolioController.getProfile);
apiRouter.put('/profile', PortfolioController.updateProfile);

// Projects
apiRouter.get('/projects', PortfolioController.getProjects);
apiRouter.get('/projects/:id', PortfolioController.getProjectById);
apiRouter.post('/projects', PortfolioController.createProject);
apiRouter.put('/projects/:id', PortfolioController.updateProject);
apiRouter.delete('/projects/:id', PortfolioController.deleteProject);

// Skills
apiRouter.get('/skills', PortfolioController.getSkills);

// Experience
apiRouter.get('/experience', PortfolioController.getExperience);

// Contact & Email Dispatch
apiRouter.post('/contact', PortfolioController.submitContact);

// Messages (Admin)
apiRouter.get('/messages', PortfolioController.getMessages);
apiRouter.patch('/messages/:id/read', PortfolioController.markMessageRead);
apiRouter.delete('/messages/:id', PortfolioController.deleteMessage);

// Analytics
apiRouter.get('/analytics', PortfolioController.getAnalytics);
apiRouter.post('/analytics/track', PortfolioController.trackEvent);
