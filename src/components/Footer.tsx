import React from 'react';
import { Terminal, Database, Code2, ArrowUp, Github, Linkedin, Mail, Heart, Server } from 'lucide-react';
import { DatabaseStatus } from '../types';

interface FooterProps {
  developerName: string;
  dbStatus?: DatabaseStatus;
  onOpenAdmin: () => void;
  onOpenApiExplorer: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  developerName,
  dbStatus,
  onOpenAdmin,
  onOpenApiExplorer,
  onOpenResume,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">{developerName || 'Badugu Nagamallesh'}</div>
              <div className="text-[11px] text-slate-500 font-mono">Staff Full-Stack & Systems Engineer</div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-slate-300 text-xs font-medium">
            <a href="#about" className="hover:text-sky-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-sky-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-sky-400 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">Contact</a>
            <button onClick={onOpenApiExplorer} className="hover:text-indigo-400 transition-colors">
              REST API Docs
            </button>
            <button onClick={onOpenResume} className="hover:text-amber-400 transition-colors">
              Resume
            </button>
            <button onClick={onOpenAdmin} className="hover:text-sky-400 transition-colors">
              Admin CMS
            </button>
          </div>

          {/* Back to Top */}
          <button
            id="footer-back-to-top"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {developerName}. All rights reserved.</span>
            <span>•</span>
            <span>Built with Node.js, Express, MongoDB & React 19</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{dbStatus?.type || 'In-Memory / MongoDB Engine'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
