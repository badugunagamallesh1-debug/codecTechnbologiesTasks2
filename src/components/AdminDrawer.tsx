import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Settings, 
  Database, 
  User, 
  FolderGit2, 
  MessageSquare, 
  BarChart3, 
  RotateCcw, 
  Save, 
  Trash2, 
  Plus, 
  Check, 
  AlertCircle, 
  CheckCircle2,
  Mail,
  Eye,
  Loader2,
  Clock,
  Sparkles
} from 'lucide-react';
import { Profile, Project, ContactMessage, DatabaseStatus, AnalyticsData } from '../types';
import { api } from '../services/api';

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  projects: Project[];
  onRefreshData: () => Promise<void>;
  onSuccessToast: (title: string, message: string) => void;
  onErrorToast: (title: string, message: string) => void;
}

type TabType = 'db' | 'profile' | 'projects' | 'messages' | 'analytics';

export const AdminDrawer: React.FC<AdminDrawerProps> = ({
  isOpen,
  onClose,
  profile,
  projects,
  onRefreshData,
  onSuccessToast,
  onErrorToast,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('db');
  const [dbStatus, setDbStatus] = useState<DatabaseStatus | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Editable Profile state
  const [editProfile, setEditProfile] = useState<Profile>({ ...profile });

  // Project Editor state
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [projectForm, setProjectForm] = useState<Partial<Project>>({
    title: '',
    tagline: '',
    description: '',
    category: 'Full-Stack',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    demoUrl: '',
    githubUrl: '',
    technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
    keyFeatures: ['High throughput event pipeline', 'Automated indexing'],
    featured: false,
  });

  useEffect(() => {
    setEditProfile({ ...profile });
  }, [profile]);

  useEffect(() => {
    if (isOpen) {
      loadAdminData();
    }
  }, [isOpen]);

  const loadAdminData = async () => {
    setIsLoading(true);
    try {
      const [healthRes, msgList, analyticsData] = await Promise.all([
        api.getHealth(),
        api.getMessages(),
        api.getAnalytics(),
      ]);
      setDbStatus(healthRes.database);
      setMessages(msgList);
      setAnalytics(analyticsData);
    } catch (err) {
      console.warn('Error loading admin suite data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    setIsLoading(true);
    try {
      await api.updateProfile(editProfile);
      await onRefreshData();
      onSuccessToast('Profile Updated', 'Your engineer profile has been saved to the backend database.');
    } catch (err) {
      onErrorToast('Update Failed', (err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) {
      onErrorToast('Validation', 'Project title and description are required.');
      return;
    }

    setIsLoading(true);
    try {
      await api.createProject(projectForm);
      await onRefreshData();
      setIsCreatingProject(false);
      setProjectForm({
        title: '',
        tagline: '',
        description: '',
        category: 'Full-Stack',
        thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
        demoUrl: '',
        githubUrl: '',
        technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
        keyFeatures: ['Microservices architecture'],
        featured: false,
      });
      onSuccessToast('Project Created', 'New project document created in MongoDB.');
    } catch (err) {
      onErrorToast('Creation Failed', (err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project document?')) return;
    setIsLoading(true);
    try {
      await api.deleteProject(id);
      await onRefreshData();
      onSuccessToast('Project Deleted', 'Project document removed from database.');
    } catch (err) {
      onErrorToast('Delete Failed', (err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkMessageRead = async (id: string) => {
    try {
      await api.markMessageRead(id);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
    } catch (err) {
      onErrorToast('Error', (err as Error).message);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      onSuccessToast('Message Deleted', 'Message record removed from MongoDB collection.');
    } catch (err) {
      onErrorToast('Error', (err as Error).message);
    }
  };

  const handleResetDatabase = async () => {
    if (!confirm('Reset database to default seed state? All custom edits will revert to original.')) return;
    setIsLoading(true);
    try {
      await api.seedDatabase();
      await onRefreshData();
      await loadAdminData();
      onSuccessToast('Database Reset', 'Database repopulated with default seed data.');
    } catch (err) {
      onErrorToast('Reset Failed', (err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="admin-drawer-backdrop" className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
        <motion.div
          id="admin-drawer-content"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-2xl h-full bg-slate-950 border-l border-slate-800 flex flex-col shadow-2xl overflow-hidden text-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-950 border border-sky-700 flex items-center justify-center text-sky-400">
                <Settings className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Full-Stack Portfolio Studio</h3>
                <p className="text-xs text-slate-400 font-mono">CMS, MongoDB Engine & Message Hub</p>
              </div>
            </div>

            <button
              id="admin-drawer-close-btn"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 px-6 py-2 border-b border-slate-800 bg-slate-950 overflow-x-auto">
            <button
              id="admin-tab-db"
              onClick={() => setActiveTab('db')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                activeTab === 'db' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Database & Health</span>
            </button>

            <button
              id="admin-tab-profile"
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                activeTab === 'profile' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>

            <button
              id="admin-tab-projects"
              onClick={() => setActiveTab('projects')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                activeTab === 'projects' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Manage Projects ({projects.length})</span>
            </button>

            <button
              id="admin-tab-messages"
              onClick={() => setActiveTab('messages')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                activeTab === 'messages' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Inquiries ({messages.length})</span>
            </button>

            <button
              id="admin-tab-analytics"
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                activeTab === 'analytics' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Analytics</span>
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* TAB 1: Database & Health */}
            {activeTab === 'db' && (
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <Database className="w-4 h-4 text-emerald-400" />
                      <span>Data Storage Layer</span>
                    </div>
                    <span className="px-2.5 py-0.5 text-xs font-mono rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ONLINE & CONNECTED
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono text-slate-300">
                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">ENGINE TYPE</span>
                      <span className="text-sky-400 font-bold">{dbStatus?.type || 'Resilient In-Memory / Mongo Store'}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">DATABASE NAME</span>
                      <span className="text-emerald-400 font-bold">{dbStatus?.databaseName || 'portfolio-db'}</span>
                    </div>
                  </div>

                  {/* Document Counts */}
                  {dbStatus?.documentCounts && (
                    <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                      <span className="text-slate-400 font-mono font-bold block text-[11px]">COLLECTION DOCUMENT COUNTS:</span>
                      <div className="grid grid-cols-4 gap-2 text-center font-mono">
                        <div className="p-2 rounded bg-slate-950 border border-slate-800">
                          <div className="text-white font-bold">{dbStatus.documentCounts.projects}</div>
                          <div className="text-[10px] text-slate-500">projects</div>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-slate-800">
                          <div className="text-white font-bold">{dbStatus.documentCounts.skills}</div>
                          <div className="text-[10px] text-slate-500">skills</div>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-slate-800">
                          <div className="text-white font-bold">{dbStatus.documentCounts.experiences}</div>
                          <div className="text-[10px] text-slate-500">experience</div>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-slate-800">
                          <div className="text-white font-bold">{dbStatus.documentCounts.messages}</div>
                          <div className="text-[10px] text-slate-500">messages</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* MongoDB Connection Guide */}
                <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-2.5">
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Connecting your External MongoDB Atlas Cluster</span>
                  </h4>
                  <p className="text-slate-400 leading-relaxed">
                    The backend supports instant live connection to any MongoDB Atlas URI. Simply set <code className="text-sky-300">MONGODB_URI</code> in your environment variables / secrets panel:
                  </p>
                  <pre className="p-3 rounded-lg bg-slate-950 font-mono text-[11px] text-sky-300 overflow-x-auto">
                    MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/portfolio?retryWrites=true&w=majority"
                  </pre>
                  <p className="text-[11px] text-slate-500">
                    When MONGODB_URI is not set, the server runs seamlessly on its built-in in-memory document engine.
                  </p>
                </div>

                {/* Reset Action */}
                <div className="p-5 rounded-xl bg-rose-950/20 border border-rose-900/40 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-rose-300">Reset All Collections to Default</h4>
                    <p className="text-[11px] text-slate-400">Restore original high-caliber seed data</p>
                  </div>
                  <button
                    id="admin-reset-db-btn"
                    onClick={handleResetDatabase}
                    disabled={isLoading}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Data</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: Edit Profile */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Full Name</label>
                    <input
                      type="text"
                      value={editProfile.name}
                      onChange={(e) => setEditProfile({ ...editProfile, name: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Role / Professional Title</label>
                    <input
                      type="text"
                      value={editProfile.role}
                      onChange={(e) => setEditProfile({ ...editProfile, role: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="col-span-2 space-y-1">
                    <label className="text-slate-300 font-medium">Hero Headline</label>
                    <input
                      type="text"
                      value={editProfile.headline}
                      onChange={(e) => setEditProfile({ ...editProfile, headline: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Email Address</label>
                    <input
                      type="email"
                      value={editProfile.email}
                      onChange={(e) => setEditProfile({ ...editProfile, email: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Location</label>
                    <input
                      type="text"
                      value={editProfile.location}
                      onChange={(e) => setEditProfile({ ...editProfile, location: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="col-span-2 space-y-1">
                    <label className="text-slate-300 font-medium">Bio Narrative (First Paragraph)</label>
                    <textarea
                      rows={3}
                      value={editProfile.bio?.[0] || ''}
                      onChange={(e) => {
                        const newBio = [...(editProfile.bio || [])];
                        newBio[0] = e.target.value;
                        setEditProfile({ ...editProfile, bio: newBio });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <button
                  id="admin-save-profile-btn"
                  onClick={handleSaveProfile}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow transition-all disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile to Database</span>
                </button>
              </div>
            )}

            {/* TAB 3: Manage Projects */}
            {activeTab === 'projects' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">Portfolio Projects ({projects.length})</h4>
                  <button
                    id="admin-new-project-toggle-btn"
                    onClick={() => setIsCreatingProject(!isCreatingProject)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isCreatingProject ? 'Cancel' : 'Add Project'}</span>
                  </button>
                </div>

                {isCreatingProject && (
                  <form onSubmit={handleCreateProject} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                    <h5 className="font-bold text-white">Create New Project Document</h5>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-slate-300">Project Title</label>
                        <input
                          type="text"
                          required
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-300">Category</label>
                        <select
                          value={projectForm.category}
                          onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as any })}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                        >
                          <option value="Full-Stack">Full-Stack</option>
                          <option value="Backend">Backend</option>
                          <option value="Frontend">Frontend</option>
                          <option value="Cloud & DevOps">Cloud & DevOps</option>
                          <option value="AI & Data">AI & Data</option>
                        </select>
                      </div>
                      <div className="col-span-2 space-y-1">
                        <label className="text-slate-300">Short Tagline</label>
                        <input
                          type="text"
                          value={projectForm.tagline}
                          onChange={(e) => setProjectForm({ ...projectForm, tagline: e.target.value })}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div className="col-span-2 space-y-1">
                        <label className="text-slate-300">Description</label>
                        <textarea
                          rows={2}
                          required
                          value={projectForm.description}
                          onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs"
                    >
                      Save to MongoDB
                    </button>
                  </form>
                )}

                <div className="space-y-2">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-white truncate">{proj.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{proj.category} • {proj.technologies.slice(0, 3).join(', ')}</div>
                      </div>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 bg-slate-950 rounded-lg border border-slate-800"
                        title="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: Inquiries */}
            {activeTab === 'messages' && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white">Received Contact Inquiries ({messages.length})</h4>
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-8">No contact inquiries received yet.</p>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-4 rounded-xl border text-xs space-y-2 ${
                          msg.read
                            ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                            : 'bg-slate-900 border-sky-500/40 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="font-bold text-white flex items-center gap-2">
                            <span>{msg.name}</span>
                            <span className="text-slate-400 text-[11px] font-normal">&lt;{msg.email}&gt;</span>
                            {!msg.read && (
                              <span className="px-1.5 py-0.5 text-[9px] bg-sky-500 text-white rounded font-mono">NEW</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {!msg.read && (
                              <button
                                onClick={() => handleMarkMessageRead(msg.id)}
                                className="text-[10px] text-sky-400 hover:underline"
                              >
                                Mark Read
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteMessage(msg.id)}
                              className="text-slate-500 hover:text-rose-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="font-semibold text-sky-300">{msg.subject}</div>
                        <p className="text-slate-300 text-xs bg-slate-950/80 p-2.5 rounded-lg border border-slate-800/80 whitespace-pre-wrap">
                          {msg.message}
                        </p>

                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                          <span>Service: {msg.serviceInterest || 'General'}</span>
                          <span>{new Date(msg.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: Analytics */}
            {activeTab === 'analytics' && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white">Live Portfolio Interaction Analytics</h4>
                {analytics && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-mono">
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xl font-bold text-white">{analytics.views}</div>
                      <div className="text-[10px] text-slate-400 uppercase mt-0.5">Page Views</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xl font-bold text-emerald-400">{analytics.contactSubmissions}</div>
                      <div className="text-[10px] text-slate-400 uppercase mt-0.5">Inquiries</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xl font-bold text-amber-400">{analytics.resumeDownloads}</div>
                      <div className="text-[10px] text-slate-400 uppercase mt-0.5">Resume DLs</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-xl font-bold text-indigo-400">{analytics.apiCalls}</div>
                      <div className="text-[10px] text-slate-400 uppercase mt-0.5">REST API Hits</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
