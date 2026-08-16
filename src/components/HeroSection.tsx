import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  Terminal, 
  Copy, 
  Check, 
  Sparkles, 
  Layers, 
  Server, 
  Database, 
  Cpu, 
  Code2, 
  FileText 
} from 'lucide-react';
import { Profile } from '../types';

interface HeroSectionProps {
  profile: Profile;
  onOpenResume: () => void;
  onOpenApiExplorer: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onOpenResume,
  onOpenApiExplorer,
}) => {
  const [copiedCurl, setCopiedCurl] = useState(false);

  const curlSnippet = `curl -s "${window.location.origin}/api/profile" | jq .`;

  const copyCurl = () => {
    navigator.clipboard.writeText(curlSnippet);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bio, Roles, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-medium text-emerald-400 shadow-sm backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Staff & Senior Engineering Roles</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Full-Stack Systems & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">
                  Scalable Web Architecture
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl leading-relaxed">
                {profile.headline || 'Architecting resilient cloud-native platforms, high-throughput microservices, and modern user experiences.'}
              </p>
            </motion.div>

            {/* Core Tech Stack Badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {(profile.featuredTags || ['Node.js & Express', 'TypeScript', 'MongoDB & Mongoose', 'React 19', 'Docker', 'Distributed Systems']).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono rounded-md bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-sky-500/40 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-3"
            >
              <a
                id="hero-projects-cta"
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-contact-cta"
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm transition-all hover:border-slate-600 active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
              </a>

              <button
                id="hero-resume-cta"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 border border-slate-800 font-medium text-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Resume</span>
              </button>

              <button
                id="hero-api-sandbox-cta"
                onClick={onOpenApiExplorer}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-xs transition-colors"
              >
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span>REST API</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex items-center gap-4 pt-2 text-slate-400 text-sm"
            >
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Connect:</span>
              <a
                href={profile.githubUrl || 'https://github.com'}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900/70 border border-slate-800 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl || 'https://linkedin.com'}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900/70 border border-slate-800 hover:text-sky-400 hover:border-slate-700 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="p-2 rounded-lg bg-slate-900/70 border border-slate-800 hover:text-amber-400 hover:border-slate-700 transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Live Terminal Card & Interactive Snapshot */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            {/* Terminal Window Component */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-2xl border border-slate-800/90 bg-slate-950/90 shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">portfolio-service.ts</span>
                </div>
                <button
                  id="terminal-copy-curl-btn"
                  onClick={copyCurl}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-sky-300 transition-colors"
                  title="Copy curl command"
                >
                  {copiedCurl ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy curl</span>
                    </>
                  )}
                </button>
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 space-y-3 overflow-x-auto">
                <div className="flex items-center gap-2 text-sky-400">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-purple-400">~</span>
                  <span className="text-slate-200">curl -X GET /api/health</span>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800/70 text-slate-400">
                  <p className="text-emerald-400">
                    HTTP/1.1 200 OK
                  </p>
                  <p className="text-slate-300 mt-1">
                    &#123;
                  </p>
                  <p className="pl-4 text-sky-300">
                    "status": <span className="text-emerald-300">"healthy"</span>,
                  </p>
                  <p className="pl-4 text-sky-300">
                    "database": <span className="text-amber-300">"MongoDB / In-Memory Active"</span>,
                  </p>
                  <p className="pl-4 text-sky-300">
                    "engineer": <span className="text-slate-200">"{profile.name}"</span>,
                  </p>
                  <p className="pl-4 text-sky-300">
                    "role": <span className="text-purple-300">"{profile.role}"</span>,
                  </p>
                  <p className="pl-4 text-sky-300">
                    "uptime": <span className="text-emerald-300">"99.98%"</span>
                  </p>
                  <p className="text-slate-300">
                    &#125;
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
                  <span className="flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-sky-400" />
                    <span>Express.js REST Engine</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Mongoose Schema Validated</span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 text-center">
                <div className="text-xl sm:text-2xl font-bold text-white font-mono">{profile.yearsOfExperience || 7}+</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wide mt-0.5">Years Exp</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 text-center">
                <div className="text-xl sm:text-2xl font-bold text-sky-400 font-mono">{profile.completedProjectsCount || 38}+</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wide mt-0.5">Shipped Projs</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 text-center">
                <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">1.4k+</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wide mt-0.5">Git Commits</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
