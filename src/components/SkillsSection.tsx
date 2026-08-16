import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Server, 
  Database, 
  Layout, 
  Cloud, 
  Terminal, 
  CheckCircle2, 
  Cpu, 
  Sparkles, 
  Layers,
  Code2
} from 'lucide-react';
import { SkillCategory } from '../types';

interface SkillsSectionProps {
  skillsData: SkillCategory[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skillsData }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'server':
        return Server;
      case 'database':
        return Database;
      case 'layout':
        return Layout;
      case 'cloud':
        return Cloud;
      default:
        return Code2;
    }
  };

  const activeCategory = skillsData[activeCategoryIndex] || skillsData[0];

  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-950/70 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60 text-xs font-mono text-sky-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>03 // TECHNICAL MASTERY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Full-Stack Skill Matrix & Capabilities
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Engineered proficiency across backend microservices, high-volume database engines, and modern client applications.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {skillsData.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.iconName);
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.id}
                id={`skill-tab-${cat.id}`}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/25 scale-[1.02]'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Skill Matrix Display */}
        {activeCategory && (
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>{activeCategory.name}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {activeCategory.description}
                </p>
              </div>
              <span className="text-xs font-mono text-sky-400 bg-sky-950/60 border border-sky-800 px-3 py-1 rounded-md self-start sm:self-auto">
                {activeCategory.skills.length} core proficiencies
              </span>
            </div>

            {/* Skills Grid with Progress Meters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {activeCategory.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{skill.name}</span>
                      {skill.badge && (
                        <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                          {skill.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-slate-400">{skill.experienceYears} yrs</span>
                      <span className="text-sky-400 font-bold">{skill.level}%</span>
                    </div>
                  </div>

                  {/* Meter Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: sIdx * 0.05 }}
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Database & Express Architectural Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 text-sm font-semibold">
              <Database className="w-4 h-4" />
              <span>MongoDB & ODM Architecture</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Schema validation with Mongoose, complex aggregation pipelines, TTL indexing, and ACID multi-document transactions.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
              <Server className="w-4 h-4" />
              <span>Layered MVC & RESTful APIs</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Express controllers, custom middleware pipelines, token-based rate limiting, and RFC 7807 compliant error envelopes.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold">
              <Cpu className="w-4 h-4" />
              <span>Full-Stack Type Safety</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Unified TypeScript interfaces shared across Node.js runtime and React 19 view layers for zero type mismatches.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
