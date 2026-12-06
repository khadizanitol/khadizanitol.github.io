import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Menu,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  DEFAULT_PROFILE,
  PortfolioProfile,
  ProjectCategory,
  ProjectItem,
} from './data/portfolioData';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { CustomizeModal } from './components/CustomizeModal';
import { ScopeEstimator } from './components/ScopeEstimator';
import { EngagementModels } from './components/EngagementModels';

const STORAGE_KEY = 'khadizanitol_accounting_profile_v5';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'QuickBooks & Xero',
  'Reconciliation & Cleanup',
  'Financial Reporting',
];

export default function App() {
  const [profile, setProfile] = useState<PortfolioProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_PROFILE;
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectScope, setProjectScope] = useState('Full-Cycle Monthly Bookkeeping');
  const [budgetRange, setBudgetRange] = useState('Custom Quote After Free Review');
  const [projectMessage, setProjectMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage write errors
    }
  }, [profile]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return profile.projects;
    return profile.projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, profile.projects]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const buildFormattedBrief = () => {
    return [
      `Hello ${profile.name},`,
      '',
      `Name: ${senderName || 'Not provided'}`,
      `Email: ${senderEmail || 'Not provided'}`,
      `Service Scope: ${projectScope}`,
      `Estimated Budget: ${budgetRange}`,
      '',
      'Accounting & Bookkeeping Requirements:',
      projectMessage || 'I would like to discuss bookkeeping and accounting support.',
    ].join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedBrief());
      setBriefCopied(true);
      setFormFeedback('Project brief copied to clipboard.');
      setTimeout(() => setBriefCopied(false), 2500);
    } catch {
      setFormFeedback('Please use the Send via Email button to send your inquiry.');
    }
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !projectMessage.trim()) {
      setFormFeedback('Please enter your name, email, and a short summary of your books.');
      return;
    }
    const subject = encodeURIComponent(`[Bookkeeping Inquiry] ${projectScope} — ${senderName}`);
    const body = encodeURIComponent(buildFormattedBrief());
    setFormFeedback('Opening your email client with your prepared brief.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleStartSimilarProject = (projectTitle: string) => {
    setProjectMessage(
      `I would like to discuss a bookkeeping & accounting engagement similar to "${projectTitle}".`
    );
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimatedScope = (summary: string, scopeName: string) => {
    if (scopeName.includes('Catch-Up')) {
      setProjectScope('Catch-Up & Clean-Up Books');
    } else if (scopeName.includes('Invoices')) {
      setProjectScope('Process Invoices, Bills & AR/AP');
    } else if (scopeName.includes('Payroll')) {
      setProjectScope('Manage Payroll & Taxation');
    } else {
      setProjectScope('Full-Cycle Monthly Bookkeeping');
    }
    setProjectMessage(summary);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectEngagementTier = (tierTitle: string, scopeValue: string) => {
    setProjectScope(scopeValue);
    setBudgetRange('Custom Quote After Free Review');
    setProjectMessage(
      `Hi Khadiza, I am interested in your "${tierTitle}" engagement model. Please let me know what details you need to prepare a custom proposal.`
    );
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0B1324] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            {profile.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#work"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Case Studies
            </a>
            <a
              href="#software"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Software
            </a>
            <a
              href="#services"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#platforms"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Platforms
            </a>
            <a
              href="#contact"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              Hire Me
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-3 text-sm font-medium text-slate-700"
          >
            {[
              { href: '#work', label: 'Case Studies' },
              { href: '#software', label: 'Software' },
              { href: '#services', label: 'Services' },
              { href: '#platforms', label: 'Platforms' },
              { href: '#contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-orange-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Crisp White, Sunset Orange & Midnight Navy Executive Hero */}
        <section className="relative bg-white overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.08),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(15,23,42,0.04),transparent_55%)]"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                <div className="space-y-5">
                  <p className="text-sm font-semibold text-orange-600 tracking-wide">
                    {profile.kicker}
                  </p>

                  <h1 className="text-[clamp(2.35rem,4.3vw,4rem)] leading-[1.06] tracking-tight font-bold text-[#0B1324] text-balance">
                    {profile.headline}{' '}
                    <span
                      className="italic font-semibold text-orange-600"
                      style={{ fontFamily: 'var(--font-serif-accent)' }}
                    >
                      {profile.headlineItalic}
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                    {profile.bio}
                  </p>
                </div>

                <div className="space-y-5 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-sm shadow-orange-600/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600"
                    >
                      <span>Book a Free Consultation</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#work"
                      className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#0B1324] bg-white hover:bg-slate-50 border border-slate-300 hover:border-orange-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore Case Studies
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-slate-600">
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1324] hover:text-orange-600 transition-colors whitespace-nowrap"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                    <a
                      href={profile.upworkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1324] hover:text-orange-600 transition-colors whitespace-nowrap"
                    >
                      <span>Upwork</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                    <a
                      href={profile.fiverrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1324] hover:text-orange-600 transition-colors whitespace-nowrap"
                    >
                      <span>Fiverr</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                    <a
                      href={profile.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1324] hover:text-orange-600 transition-colors whitespace-nowrap"
                    >
                      <span>Facebook</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                      ·
                    </span>
                    <span className="text-xs font-mono text-slate-500">{profile.domain}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[490px] rounded-2xl overflow-hidden bg-white border border-orange-200/80 shadow-xl shadow-slate-900/10">
                  {!portraitError ? (
                    <img
                      src={profile.portraitUrl}
                      alt={`${profile.name} — Accounting & Bookkeeping Specialist`}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-8 text-center">
                      <div className="text-3xl font-display font-bold text-[#0B1324]">
                        {profile.name}
                      </div>
                      <div className="text-sm text-slate-600 mt-1">{profile.domain}</div>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1324]/95 via-[#0B1324]/60 to-transparent px-5 pb-4 pt-14 text-white flex items-end justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold">{profile.name}</div>
                      <div className="text-xs text-slate-200">{profile.location}</div>
                    </div>
                    <div className="text-xs font-mono text-orange-400 shrink-0">
                      {profile.domain}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width 4-Column Financial Track Record Strip */}
        <section className="bg-white border-t border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {profile.metrics.map((metric) => (
              <div key={metric.label} className="py-6 px-2 sm:px-6 first:pl-0 last:pr-0">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-orange-600 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Accounting Software & Technical Stack Mastery */}
        <section id="software" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
              <div>
                <div className="text-xs font-mono text-orange-600 font-semibold">
                  Accounting &amp; Cloud Stack
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1324] mt-0.5">
                  Software proficiency &amp; reconciliation standards
                </h2>
              </div>
              <div className="text-xs font-mono text-slate-500">
                GAAP-Aligned · Audit-Ready Books
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {profile.softwareStack.map((tool, index) => (
                <div
                  key={tool.name}
                  className="bg-white border border-slate-200 hover:border-orange-400 rounded-xl px-5 py-4 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="text-sm font-bold text-[#0B1324]">{tool.name}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{tool.focus}</div>
                  </div>
                  <span className="text-xs font-mono text-orange-600 font-semibold tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-b border-slate-200 bg-white overflow-hidden py-3 select-none"
        >
          <div className="flex w-max animate-marquee text-xs font-mono text-slate-500 tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 px-3 whitespace-nowrap">
                <span>quickbooks online</span>
                <span className="text-orange-500">·</span>
                <span>xero cloud accounting</span>
                <span className="text-orange-500">·</span>
                <span>bank &amp; credit card reconciliation</span>
                <span className="text-orange-500">·</span>
                <span>accounts payable &amp; receivable</span>
                <span className="text-orange-500">·</span>
                <span>profit &amp; loss · balance sheet</span>
                <span className="text-orange-500">·</span>
                <span>wave · sage · tally · excel</span>
                <span className="text-orange-500">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Financial Case Studies Bento Grid */}
        <section id="work" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono text-orange-600 font-semibold">
                  Selected Accounting Engagements
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1324] text-balance">
                  Proven results across cleanups, monthly closes, and financial reporting.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter case studies by accounting focus"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600 ${
                        isActive
                          ? 'bg-orange-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`group text-left bg-white border border-slate-200 hover:border-orange-500 rounded-2xl overflow-hidden flex flex-col transition-colors focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    project.featured && activeCategory === 'All' ? 'lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  <div className="w-full h-56 sm:h-64 overflow-hidden border-b border-slate-200 transition-transform duration-200 group-hover:scale-[1.01]">
                    <ProjectArtwork
                      variant={project.visualVariant}
                      title={project.title}
                      featured={project.featured}
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono tabular-nums">
                        <span>
                          {project.index} · {project.category} · {project.year}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors shrink-0" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0B1324] group-hover:text-orange-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4 text-xs">
                      <span className="text-slate-500 truncate">{project.client}</span>
                      <span className="font-semibold text-emerald-700 shrink-0 tabular-nums">
                        {project.outcome}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Interactive Scope Planner (Warm Yellow & Midnight Navy Contrast Band) */}
        <section id="services" className="bg-yellow-400 text-[#0B1324] py-16 sm:py-24 border-y border-yellow-500/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-900/15">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono font-semibold text-orange-800">
                  Bookkeeping &amp; Accounting Services
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1324] text-balance">
                  Structured financial stewardship from daily entries to month-end close.
                </h2>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1324] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-900/15">
              {profile.services.map((service, idx) => (
                <div
                  key={service.index}
                  className={`py-8 md:py-10 border-b border-slate-900/15 last:border-b-0 ${
                    idx % 2 === 0 ? 'md:pr-10 md:border-r md:border-slate-900/15' : 'md:pl-10'
                  } ${idx >= profile.services.length - 2 ? 'md:border-b-0' : ''}`}
                >
                  <div className="text-sm font-mono font-semibold text-orange-800 tabular-nums">
                    {service.index}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1324] mt-2">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-900/85 leading-relaxed mt-3 max-w-lg">
                    {service.description}
                  </p>
                  <div className="mt-5 text-xs font-mono font-medium text-slate-800">
                    {service.deliverables}
                  </div>
                </div>
              ))}
            </div>

            <ScopeEstimator onApplyScope={handleApplyEstimatedScope} />
          </div>
        </section>

        <EngagementModels onSelectTier={handleSelectEngagementTier} />

        {/* Verified Platforms + Client Outcomes */}
        <section id="platforms" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-12">
            <div className="space-y-2 max-w-2xl mb-10">
              <div className="text-xs font-mono text-orange-600 font-semibold">
                Verified Profiles &amp; Hire Channels
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1324] text-balance">
                Hire securely on Upwork, Fiverr, or connect via LinkedIn &amp; Facebook.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-slate-50 border border-slate-200 hover:border-orange-500 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>01 · Executive Profile</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1324] group-hover:text-orange-600 transition-colors">
                    LinkedIn
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Review full accounting experience, credentials, and remote consulting availability.
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-500 truncate">
                  linkedin.com/in/khadiza-nitol-56a55b159
                </div>
              </a>

              <a
                href={profile.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-slate-50 border border-slate-200 hover:border-orange-500 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>02 · Hourly &amp; Retainer</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1324] group-hover:text-orange-600 transition-colors">
                    Upwork
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ongoing monthly bookkeeping, QuickBooks/Xero cleanup contracts, and verified reviews.
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-500 truncate">
                  upwork.com/freelancers/khadizanitol
                </div>
              </a>

              <a
                href={profile.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-slate-50 border border-slate-200 hover:border-orange-500 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>03 · Fixed-Scope Gigs</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1324] group-hover:text-orange-600 transition-colors">
                    Fiverr
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Structured packages for bank reconciliation, financial statements, and catch-up books.
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-500 truncate">
                  fiverr.com/sellers/khadiza_nitol
                </div>
              </a>

              <a
                href={profile.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-slate-50 border border-slate-200 hover:border-orange-500 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>04 · Direct Community</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1324] group-hover:text-orange-600 transition-colors">
                    Facebook
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Follow updates, quick consultations, and direct messaging for bookkeeping inquiries.
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-500 truncate">
                  facebook.com/nitolmijan
                </div>
              </a>
            </div>
          </div>

          {/* Client Testimonials */}
          <div id="testimonials" className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
            <div className="border-t border-slate-200 pt-12">
              <div className="mb-8">
                <div className="text-xs font-mono text-orange-600 font-semibold">Client Trust</div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324] mt-1">
                  What business owners &amp; controllers say about working together.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {profile.testimonials.map((item) => (
                  <article
                    key={item.author}
                    className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="text-xs font-mono text-slate-500">Via {item.platform}</div>
                      <blockquote
                        className="text-lg sm:text-xl italic leading-snug text-slate-900"
                        style={{ fontFamily: 'var(--font-serif-accent)' }}
                      >
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="pt-4 border-t border-slate-200 space-y-2">
                      <div className="text-xs font-semibold text-emerald-700">{item.outcome}</div>
                      <div>
                        <div className="text-sm font-semibold text-[#0B1324]">{item.author}</div>
                        <div className="text-xs text-slate-500">
                          {item.role} · {item.company}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Interactive Brief */}
        <section id="contact" className="bg-slate-50 border-t border-slate-200 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-orange-600 font-semibold">
                    Get In Touch
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1324] text-balance">
                    Ready for stress-free reconciliations &amp; clean books?
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Share your accounting software, how many months need attention, and your goals. I respond within 24 hours with a clear plan.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm text-slate-800 min-w-0">
                      <Mail className="w-4 h-4 text-orange-600 shrink-0" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium hover:text-orange-600 underline underline-offset-4 truncate"
                      >
                        {profile.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-orange-50 hover:text-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      {emailCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmitInquiry} className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="client-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      placeholder="e.g. David Chen"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-orange-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="client-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Your Email
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-orange-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="project-scope" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      id="project-scope"
                      value={projectScope}
                      onChange={(e) => setProjectScope(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-orange-600"
                    >
                      <option value="Full-Cycle Monthly Bookkeeping">Full-Cycle Monthly Bookkeeping</option>
                      <option value="Process Invoices, Bills & AR/AP">Process Invoices, Bills &amp; AR/AP</option>
                      <option value="Manage Payroll & Taxation">Manage Payroll &amp; Taxation</option>
                      <option value="Catch-Up & Clean-Up Books">Catch-Up &amp; Clean-Up Books</option>
                      <option value="Bank & Payment Reconciliation">Bank &amp; Payment Reconciliation</option>
                      <option value="AP/AR & Financial Reporting">AP/AR &amp; Financial Reporting</option>
                      <option value="QuickBooks / Xero / MYOB Migration">QuickBooks / Xero / MYOB Migration</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget-range" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Engagement Preference
                    </label>
                    <select
                      id="budget-range"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-orange-600"
                    >
                      <option value="Custom Quote After Free Review">Custom Quote After Free Review</option>
                      <option value="Ongoing Monthly Retainer">Ongoing Monthly Retainer</option>
                      <option value="Fixed-Scope Cleanup / Migration">Fixed-Scope Cleanup / Migration</option>
                      <option value="Hourly Upwork / Fiverr Arrangement">Hourly Upwork / Fiverr Arrangement</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="project-message" className="block text-xs font-medium text-slate-700 mb-1.5">
                    About Your Books &amp; Software
                  </label>
                  <textarea
                    id="project-message"
                    rows={4}
                    required
                    placeholder="Tell me which software you use (QuickBooks, Xero, Wave, Excel), monthly transaction volume, and your deadline..."
                    value={projectMessage}
                    onChange={(e) => setProjectMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-orange-600"
                  />
                </div>

                {formFeedback && (
                  <p className="text-xs font-medium text-emerald-700" role="status">
                    {formFeedback}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600"
                  >
                    <span>Send via Email</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {briefCopied ? (
                      <Check className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{briefCopied ? 'Brief Copied' : 'Copy Project Brief'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#0B1324]">{profile.name}</span>
            <span aria-hidden="true">·</span>
            <span>&copy; {new Date().getFullYear()} Accounting &amp; Bookkeeping Portfolio</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{profile.domain}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profile.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
            >
              Upwork
            </a>
            <a
              href={profile.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
            >
              Fiverr
            </a>
            <a
              href={profile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
            >
              Facebook
            </a>
            <button
              type="button"
              onClick={() => setIsCustomizeOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-800 hover:text-orange-600 font-medium transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize &amp; GitHub Pages Guide</span>
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={handleStartSimilarProject}
      />

      <CustomizeModal
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        profile={profile}
        onUpdateProfile={setProfile}
        onResetProfile={handleResetProfile}
      />
    </div>
  );
}
