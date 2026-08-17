import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  MapPin, 
  Mail, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Terminal, 
  Copy, 
  Check, 
  UserCheck, 
  FileCheck,
  Cpu
} from 'lucide-react';
import { Profile } from '../types';

interface AboutSectionProps {
  profile: Profile;
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email || 'badugunagamallesh1@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const engineeringPillars = [
    {
      icon: Layers,
      title: 'Layered MVC & Clean Architecture',
      description: 'Decoupled domain models, repository abstractions, strict request validation, and predictable error handling.'
    },
    {
      icon: Zap,
      title: 'High-Throughput Node.js Backends',
      description: 'Asynchronous event streaming, Redis caching layers, connection pooling, and sub-10ms p99 latency targets.'
    },
    {
      icon: ShieldCheck,
      title: 'Resilient MongoDB Data Modeling',
      description: 'Compound index tuning, transactional consistency, time-series aggregations, and automated data retention.'
    },
    {
      icon: Cpu,
      title: 'Modern Type-Safe Frontend',
      description: 'Semantic HTML5, accessible React 19 workflows, responsive Tailwind CSS styling, and zero-jank UI transitions.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-950/60 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60 text-xs font-mono text-sky-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>01 // ABOUT THE ENGINEER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering Philosophy & Expertise
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Bridging foundational systems architecture with delightful developer and end-user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Bio Narrative & Quick Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-sky-400" />
                <span>Background & Experience</span>
              </h3>

              {(profile.bio || []).map((paragraph, index) => (
                <p key={index} className="text-slate-300">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                  <span className="truncate">{profile.location || 'Nellore, Andhra Pradesh, India'}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="truncate">{profile.email || 'badugunagamallesh1@gmail.com'}</span>
                  </div>
                  <button
                    id="about-copy-email-btn"
                    onClick={copyEmail}
                    className="text-slate-400 hover:text-white p-1 ml-1"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                id="about-view-resume-btn"
                onClick={onOpenResume}
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
              >
                <FileCheck className="w-4 h-4 text-amber-400" />
                <span>View Complete Resume</span>
              </button>
              <a
                id="about-contact-btn"
                href="#contact"
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-sky-600 hover:bg-sky-500 text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Schedule a Technical Chat</span>
              </a>
            </div>
          </div>

          {/* Right Column: Core Architectural Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {engineeringPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-all hover:bg-slate-900/90"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-white">{pillar.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
