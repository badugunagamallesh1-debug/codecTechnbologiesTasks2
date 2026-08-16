import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Terminal, 
  ExternalLink,
  Layers
} from 'lucide-react';
import { Experience } from '../types';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences }) => {
  const [filterType, setFilterType] = useState<'All' | 'Work' | 'Education'>('All');

  const filtered = experiences.filter((exp) => {
    if (filterType === 'All') return true;
    return exp.type === filterType;
  });

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60 text-xs font-mono text-sky-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>04 // CAREER TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience & Education
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Track record of shipping impactful systems, leading engineering teams, and optimizing production services.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-slate-900/90 border border-slate-800 rounded-xl">
            {(['All', 'Work', 'Education'] as const).map((type) => (
              <button
                key={type}
                id={`exp-filter-${type.toLowerCase()}`}
                onClick={() => setFilterType(type)}
                className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  filterType === type
                    ? 'bg-sky-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {type === 'All' ? 'All Milestones' : type === 'Work' ? 'Work Experience' : 'Education'}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto relative border-l-2 border-slate-800 ml-4 sm:ml-auto space-y-10 pl-6 sm:pl-8">
          {filtered.map((item, idx) => {
            const isWork = item.type === 'Work';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="relative group"
              >
                {/* Timeline Dot Node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-sky-500 flex items-center justify-center text-sky-400 shadow-md shadow-sky-500/20 group-hover:scale-110 transition-transform">
                  {isWork ? <Briefcase className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
                </div>

                {/* Timeline Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800/90 hover:border-sky-500/40 transition-all shadow-lg space-y-4">
                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-white">{item.role}</h3>
                        {item.current && (
                          <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                            Current Role
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-medium text-sky-400 mt-0.5 flex items-center gap-1.5">
                        <span>{item.company}</span>
                        {item.companyUrl && (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-400 hover:text-white"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>{item.startDate} — {item.endDate}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{item.location} ({item.locationType})</span>
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Achievements List */}
                  {item.achievements && item.achievements.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Key Accomplishments & Impact
                      </h4>
                      <ul className="space-y-1.5">
                        {item.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech stack pills */}
                  {item.skillsUsed && item.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                      {item.skillsUsed.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-slate-950 border border-slate-800 text-slate-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
