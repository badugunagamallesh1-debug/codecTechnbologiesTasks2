import React, { useState, useEffect } from 'react';
import { Terminal, Database, Code, FileText, Settings, Menu, X, CheckCircle, Cpu, Mail } from 'lucide-react';
import { DatabaseStatus } from '../types';

interface NavbarProps {
  dbStatus?: DatabaseStatus;
  onOpenAdmin: () => void;
  onOpenApiExplorer: () => void;
  onOpenResume: () => void;
  developerName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  dbStatus,
  onOpenAdmin,
  onOpenApiExplorer,
  onOpenResume,
  developerName,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          id="nav-brand-logo"
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-lg p-1"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base text-slate-100 tracking-tight flex items-center gap-1.5">
              {developerName || 'Badugu Nagamallesh'}
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Available for hire" />
            </span>
            <span className="text-[11px] font-mono text-slate-400 -mt-0.5">Full-Stack Engineer</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              id={`nav-link-${link.name.toLowerCase()}`}
              href={link.href}
              className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls & DB Status */}
        <div className="hidden sm:flex items-center gap-2 lg:gap-3">
          {/* DB Indicator */}
          <button
            id="nav-db-status-pill"
            onClick={onOpenAdmin}
            title="Click to open Admin CMS and inspection panel"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-full bg-slate-900/90 border border-slate-700/70 text-slate-300 hover:border-sky-500/60 hover:text-sky-300 transition-all shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
            <Database className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden lg:inline">{dbStatus?.type.includes('MongoDB') ? 'MongoDB Atlas' : 'REST & DB Active'}</span>
          </button>

          {/* API Explorer Button */}
          <button
            id="nav-api-explorer-btn"
            onClick={onOpenApiExplorer}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors shadow-sm"
          >
            <Code className="w-3.5 h-3.5 text-indigo-400" />
            <span>API Docs</span>
          </button>

          {/* Resume Modal Trigger */}
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span>Resume</span>
          </button>

          {/* Admin CMS Trigger */}
          <button
            id="nav-admin-cms-btn"
            onClick={onOpenAdmin}
            title="Portfolio Admin & CMS Suite"
            className="p-1.5 text-slate-400 hover:text-sky-400 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Contact CTA */}
          <a
            id="nav-contact-cta"
            href="#contact"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white shadow-md shadow-sky-500/20 transition-all active:scale-95"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 mt-3 backdrop-blur-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-link-${link.name.toLowerCase()}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900 rounded-lg"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2">
            <button
              id="mobile-api-explorer-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApiExplorer();
              }}
              className="flex items-center justify-center gap-2 p-2.5 text-xs font-medium bg-slate-900 text-slate-200 border border-slate-800 rounded-lg"
            >
              <Code className="w-4 h-4 text-indigo-400" />
              API Sandbox
            </button>
            <button
              id="mobile-resume-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 p-2.5 text-xs font-medium bg-slate-900 text-slate-200 border border-slate-800 rounded-lg"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              Resume
            </button>
            <button
              id="mobile-admin-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="col-span-2 flex items-center justify-center gap-2 p-2.5 text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700 rounded-lg"
            >
              <Settings className="w-4 h-4 text-sky-400" />
              Admin CMS & Database Studio
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
