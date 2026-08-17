import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Terminal, 
  Clock, 
  ShieldCheck, 
  Database, 
  Sparkles, 
  Loader2,
  FileCheck2,
  MessageSquare
} from 'lucide-react';
import { api } from '../services/api';
import { Profile } from '../types';

interface ContactSectionProps {
  profile: Profile;
  onSuccessToast: (title: string, message: string) => void;
  onErrorToast: (title: string, message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  onSuccessToast,
  onErrorToast,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    serviceInterest: 'Full-Time Opportunity',
    budget: '$150k - $250k / Full-Time',
    timeline: 'Immediate / Next 30 Days',
    message: '',
    honeypot: '', // bot trap
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [submissionReceipt, setSubmissionReceipt] = useState<{
    messageId: string;
    createdAt: string;
    emailDispatch: {
      success: boolean;
      messageId: string;
      service: string;
      recipient: string;
      subject: string;
      logMessage: string;
    };
  } | null>(null);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errors.subject = 'Subject must be at least 3 characters.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return; // Silent discard for bots

    if (!validateForm()) {
      onErrorToast('Validation Notice', 'Please correct the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.submitContact({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        serviceInterest: formData.serviceInterest,
        budget: formData.budget,
        timeline: formData.timeline,
        message: formData.message,
      });

      // Confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#818cf8', '#34d399']
        });
      } catch {
        // ignore confetti errors
      }

      setSubmissionReceipt(response.data);
      onSuccessToast(
        'Message Stored & Dispatched',
        `Successfully sent to ${profile.name}! Server email notification processed.`
      );

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        serviceInterest: 'Full-Time Opportunity',
        budget: '$150k - $250k / Full-Time',
        timeline: 'Immediate / Next 30 Days',
        message: '',
        honeypot: '',
      });
      setClientErrors({});
    } catch (err) {
      onErrorToast('Submission Failed', (err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-950/80 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60 text-xs font-mono text-sky-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>05 // INITIATE CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let’s Build Something Exceptional
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Have a project, role, or architecture problem to discuss? Send a verified inquiry directly to the backend.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & Backend Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-sky-400" />
                <span>Direct Contact Information</span>
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                I am actively considering staff and senior full-stack roles, system architecture consulting, and high-impact engineering projects.
              </p>

              <div className="space-y-3 text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">DIRECT INBOX</span>
                    <a href={`mailto:${profile.email}`} className="text-slate-200 hover:text-sky-400">
                      {profile.email || 'badugunagamallesh1@gmail.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">RESPONSE TIME</span>
                    <span className="text-slate-200">Usually within 24 business hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Backend Verification Guarantee Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950 border border-sky-900/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">
                <Database className="w-4 h-4" />
                <span>Full-Stack Pipeline Security</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Sanitized input validation with XSS protection & rate-limiting.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Persisted in MongoDB / Mongoose collections with unique UUID.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Instant server-side email dispatch notification with formatted HTML payload.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl">
              {submissionReceipt ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-xl bg-slate-950 border border-emerald-500/40 text-left space-y-4"
                >
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                    <h3 className="text-lg font-bold text-white">Inquiry Stored & Dispatched!</h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Thank you! Your message has been saved in the portfolio database and queued for review.
                  </p>

                  <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300">
                    <div className="text-sky-400 font-bold">📡 Server Delivery Receipt:</div>
                    <div>Message ID: <span className="text-slate-400">{submissionReceipt.messageId}</span></div>
                    <div>Service: <span className="text-emerald-400">{submissionReceipt.emailDispatch.service}</span></div>
                    <div>Recipient: <span className="text-slate-400">{submissionReceipt.emailDispatch.recipient}</span></div>
                    <div>Timestamp: <span className="text-slate-400">{new Date(submissionReceipt.createdAt).toLocaleString()}</span></div>
                  </div>

                  <button
                    id="contact-send-another-btn"
                    onClick={() => setSubmissionReceipt(null)}
                    className="mt-2 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-4 text-left">
                  {/* Bot Trap */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                        Your Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Connor"
                        className={`w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                          clientErrors.name ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-sky-500'
                        }`}
                      />
                      {clientErrors.name && (
                        <p className="text-[11px] text-rose-400 mt-0.5">{clientErrors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                        Email Address <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. sarah@acme.corp"
                        className={`w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                          clientErrors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-sky-500'
                        }`}
                      />
                      {clientErrors.email && (
                        <p className="text-[11px] text-rose-400 mt-0.5">{clientErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject & Interest Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                        Subject <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Staff Full-Stack Role at Acme"
                        className={`w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                          clientErrors.subject ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-sky-500'
                        }`}
                      />
                      {clientErrors.subject && (
                        <p className="text-[11px] text-rose-400 mt-0.5">{clientErrors.subject}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-service" className="block text-xs font-medium text-slate-300">
                        Inquiry Nature
                      </label>
                      <select
                        id="contact-service"
                        value={formData.serviceInterest}
                        onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
                      >
                        <option value="Full-Time Opportunity">Full-Time Opportunity</option>
                        <option value="Architecture Consulting">Architecture Consulting</option>
                        <option value="Node.js & Mongo Audit">Node.js & MongoDB Audit</option>
                        <option value="Contract Project">Contract Project</option>
                        <option value="Technical Mentorship">Technical Mentorship</option>
                        <option value="General Question">General Question</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget & Timeline optional selects */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-budget" className="block text-xs font-medium text-slate-300">
                        Estimated Budget / Comp Range
                      </label>
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
                      >
                        <option value="$150k - $250k / Full-Time">$150k - $250k / Full-Time</option>
                        <option value="$250k+ / Staff Level">$250k+ / Staff Level</option>
                        <option value="$5k - $15k / Consulting">$5k - $15k / Consulting</option>
                        <option value="$15k+ / Enterprise">$15k+ / Enterprise Project</option>
                        <option value="Flexible / Negotiable">Flexible / Negotiable</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-timeline" className="block text-xs font-medium text-slate-300">
                        Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
                      >
                        <option value="Immediate / Next 30 Days">Immediate / Next 30 Days</option>
                        <option value="Within 1-3 Months">Within 1-3 Months</option>
                        <option value="Next Quarter / Future Pipeline">Next Quarter / Future Pipeline</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                      Message Content <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your role, company, or project requirements..."
                      className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-950 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                        clientErrors.message ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-sky-500'
                      }`}
                    />
                    <div className="flex justify-between items-center text-[11px]">
                      {clientErrors.message ? (
                        <p className="text-rose-400">{clientErrors.message}</p>
                      ) : (
                        <span className="text-slate-500">Min 10 characters</span>
                      )}
                      <span className="text-slate-500">{formData.message.length}/5000</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Validating & Storing in DB...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Verified Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
