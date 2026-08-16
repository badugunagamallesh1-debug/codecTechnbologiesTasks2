import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { ApiExplorerModal } from './components/ApiExplorerModal';
import { AdminDrawer } from './components/AdminDrawer';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';
import { api } from './services/api';
import { Profile, Project, SkillCategory, Experience, DatabaseStatus } from './types';
import { Loader2, Terminal, AlertCircle, RefreshCw } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [dbStatus, setDbStatus] = useState<DatabaseStatus | undefined>(undefined);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Modals & Drawers
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isApiExplorerOpen, setIsApiExplorerOpen] = useState<boolean>(false);
  const [apiExplorerTargetSlug, setApiExplorerTargetSlug] = useState<string | undefined>(undefined);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadAllData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const [profileData, projectsData, skillsData, expData, healthData] = await Promise.all([
        api.getProfile(),
        api.getProjects(),
        api.getSkills(),
        api.getExperience(),
        api.getHealth(),
      ]);

      setProfile(profileData);
      setProjects(projectsData);
      setSkills(skillsData);
      setExperiences(expData);
      setDbStatus(healthData.database);

      // Track page view event
      api.trackEvent('view');
    } catch (err) {
      console.error('Failed to load portfolio database payload:', err);
      setLoadError((err as Error).message || 'Unable to connect to backend server');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const handleOpenApiExplorer = (slug?: string) => {
    setApiExplorerTargetSlug(slug);
    setIsApiExplorerOpen(true);
  };

  const handleTrackResume = () => {
    api.trackEvent('resume');
  };

  if (isLoading && !profile) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-200 p-6 space-y-4 font-mono">
        <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-sky-500/30 flex items-center justify-center text-sky-400 shadow-xl shadow-sky-500/10">
          <Terminal className="w-7 h-7 animate-pulse" />
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
          <span>Booting Node.js Express API & Initializing Database...</span>
        </div>
        <p className="text-xs text-slate-500 max-w-sm text-center">
          Loading MongoDB collections, profile data, projects, and REST API definitions.
        </p>
      </div>
    );
  }

  if (loadError && !profile) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-200 p-6 space-y-4">
        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-center max-w-md space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
          <h2 className="text-base font-bold text-white">Backend Connection Notice</h2>
          <p className="text-xs text-slate-300">{loadError}</p>
          <button
            onClick={() => loadAllData()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Handshake</span>
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-white font-sans antialiased">
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Main Sticky Navbar */}
      <Navbar
        dbStatus={dbStatus}
        developerName={profile.name}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenApiExplorer={() => handleOpenApiExplorer()}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Page Content */}
      <main id="main-content">
        <HeroSection
          profile={profile}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenApiExplorer={() => handleOpenApiExplorer()}
        />

        <AboutSection
          profile={profile}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <ProjectsSection
          projects={projects}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <SkillsSection
          skillsData={skills}
        />

        <ExperienceSection
          experiences={experiences}
        />

        <ContactSection
          profile={profile}
          onSuccessToast={(title, msg) => addToast('success', title, msg)}
          onErrorToast={(title, msg) => addToast('error', title, msg)}
        />
      </main>

      {/* Footer */}
      <Footer
        developerName={profile.name}
        dbStatus={dbStatus}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenApiExplorer={() => handleOpenApiExplorer()}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenApiExplorer={(slug) => handleOpenApiExplorer(slug)}
      />

      {/* Resume Viewer / Exporter Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        profile={profile}
        experiences={experiences}
        skills={skills}
        onTrackDownload={handleTrackResume}
      />

      {/* Interactive REST API Explorer Modal */}
      <ApiExplorerModal
        isOpen={isApiExplorerOpen}
        onClose={() => {
          setIsApiExplorerOpen(false);
          setApiExplorerTargetSlug(undefined);
        }}
        initialProjectSlug={apiExplorerTargetSlug}
      />

      {/* Admin CMS & Database Management Drawer */}
      <AdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        profile={profile}
        projects={projects}
        onRefreshData={loadAllData}
        onSuccessToast={(title, msg) => addToast('success', title, msg)}
        onErrorToast={(title, msg) => addToast('error', title, msg)}
      />
    </div>
  );
}
