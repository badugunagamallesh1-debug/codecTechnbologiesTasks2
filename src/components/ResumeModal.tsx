import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  Copy, 
  Check, 
  Mail, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Terminal,
  Code2
} from 'lucide-react';
import { Profile, Experience, SkillCategory } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  experiences: Experience[];
  skills: SkillCategory[];
  onTrackDownload?: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
  experiences,
  skills,
  onTrackDownload,
}) => {
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    if (onTrackDownload) onTrackDownload();
    window.print();
  };

  const handleDownloadJson = () => {
    if (onTrackDownload) onTrackDownload();
    const data = { profile, experiences, skills };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.replace(/\s+/g, '_')}_Resume_Data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyMarkdown = () => {
    const md = `
# ${profile.name}
**${profile.role}**  
Email: ${profile.email} | Location: ${profile.location}  
GitHub: ${profile.githubUrl} | LinkedIn: ${profile.linkedinUrl}

---

## Professional Summary
${profile.bio.join('\n\n')}

---

## Core Skills
${skills.map(s => `* **${s.name}**: ${s.skills.map(sk => sk.name).join(', ')}`).join('\n')}

---

## Work Experience
${experiences.map(e => `
### ${e.role} — ${e.company} (${e.startDate} - ${e.endDate})
*Location: ${e.location} (${e.locationType})*
${e.description}
${e.achievements.map(a => `- ${a}`).join('\n')}
*Technologies: ${e.skillsUsed.join(', ')}*
`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  return (
    <AnimatePresence>
      <div id="resume-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          id="resume-modal-content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-amber-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                Executive Engineering Resume
              </h3>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                id="resume-print-btn"
                onClick={handlePrint}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                title="Print or Export as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>

              <button
                id="resume-json-btn"
                onClick={handleDownloadJson}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                title="Export as Raw JSON"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">JSON</span>
              </button>

              <button
                id="resume-copy-md-btn"
                onClick={copyMarkdown}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                {copiedMd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copiedMd ? 'Copied' : 'Markdown'}</span>
              </button>

              <button
                id="resume-modal-close-btn"
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors ml-2"
                aria-label="Close resume modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Sheet Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-slate-900/40 text-slate-300">
            {/* Sheet Header */}
            <div className="border-b border-slate-800 pb-6 space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{profile.name}</h1>
              <div className="text-base sm:text-lg font-semibold text-sky-400">{profile.role}</div>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>{profile.location}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <span>{profile.email}</span>
                </span>
                <span>GitHub: github.com/example</span>
                <span>LinkedIn: linkedin.com/in/example</span>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                Executive Profile Summary
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                {profile.bio.join(' ')}
              </p>
            </div>

            {/* Core Competencies */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                Technical Skills & Architecture
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {skills.map((cat) => (
                  <div key={cat.id} className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                    <span className="font-bold text-white block mb-1">{cat.name}:</span>
                    <span className="text-slate-400">{cat.skills.map((s) => s.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                Career History
              </h2>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="text-sm font-bold text-white">{exp.role} — <span className="text-sky-400">{exp.company}</span></h3>
                      <span className="text-xs font-mono text-slate-400">{exp.startDate} - {exp.endDate} | {exp.location}</span>
                    </div>
                    <p className="text-xs text-slate-300">{exp.description}</p>
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 pl-1">
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx}>{ach}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
