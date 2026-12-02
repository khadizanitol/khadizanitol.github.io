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

const STORAGE_KEY = 'khadizanitol_portfolio_profile_v1';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'UI/UX Design',
  'Brand & Growth',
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
  const [projectScope, setProjectScope] = useState('Custom Web Development');
  const [budgetRange, setBudgetRange] = useState('$1,000 – $3,000');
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
      `Scope: ${projectScope}`,
      `Estimated Budget: ${budgetRange}`,
      '',
      'Project Details:',
      projectMessage || 'I would like to discuss a new project.',
    ].join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedBrief());
      setBriefCopied(true);
      setFormFeedback('Project brief copied to clipboard.');
      setTimeout(() => setBriefCopied(false), 2500);
    } catch {
      setFormFeedback('Please use the Email Client button to send your inquiry.');
    }
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !projectMessage.trim()) {
      setFormFeedback('Please enter your name, email, and a short project summary.');
      return;
    }
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectScope} — ${senderName}`);
    const body = encodeURIComponent(buildFormattedBrief());
    setFormFeedback('Opening your email client with your prepared brief.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleStartSimilarProject = (projectTitle: string) => {
    setProjectMessage(`I would like to discuss a project similar to "${projectTitle}".`);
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
    <div id="top" className="min-h-screen bg-zinc-50 text-zinc-950 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-zinc-50/90 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            {profile.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#work"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#services"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#platforms"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Platforms
            </a>
            <a
              href="#testimonials"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              Hire Me
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-700 hover:bg-zinc-200/60 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-zinc-200 bg-zinc-50 px-4 py-4 flex flex-col gap-3 text-sm font-medium text-zinc-700"
          >
            {[
              { href: '#work', label: 'Work' },
              { href: '#services', label: 'Services' },
              { href: '#platforms', label: 'Platforms' },
              { href: '#testimonials', label: 'Testimonials' },
              { href: '#contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-zinc-950"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-sm font-medium text-zinc-600">{profile.kicker}</p>

                <h1 className="text-[clamp(2.35rem,4.3vw,3.95rem)] leading-[1.06] tracking-tight font-bold text-zinc-950 text-balance">
                  {profile.headline}{' '}
                  <span
                    className="italic font-semibold text-blue-700"
                    style={{ fontFamily: 'var(--font-serif-accent)' }}
                  >
                    {profile.headlineItalic}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                  {profile.bio}
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#work"
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    View Selected Work
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-zinc-600">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-800 hover:text-blue-700 transition-colors whitespace-nowrap"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-zinc-300">
                    /
                  </span>
                  <a
                    href={profile.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-800 hover:text-blue-700 transition-colors whitespace-nowrap"
                  >
                    <span>Upwork</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-zinc-300">
                    /
                  </span>
                  <a
                    href={profile.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-800 hover:text-blue-700 transition-colors whitespace-nowrap"
                  >
                    <span>Fiverr</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-zinc-300 hidden sm:inline">
                    ·
                  </span>
                  <span className="text-xs font-mono text-zinc-500">{profile.domain}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-white border border-zinc-200">
                {!portraitError ? (
                  <img
                    src={profile.portraitUrl}
                    alt={`${profile.name} — Professional Portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 p-8 text-center">
                    <div className="text-3xl font-display font-bold text-zinc-900">
                      {profile.name}
                    </div>
                    <div className="text-sm text-zinc-500 mt-1">{profile.domain}</div>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/45 to-transparent px-5 pb-4 pt-12 text-white flex items-end justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold">{profile.name}</div>
                    <div className="text-xs text-zinc-200">{profile.location}</div>
                  </div>
                  <div className="text-xs font-mono text-zinc-200 shrink-0">
                    {profile.domain}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column metrics strip below hero split */}
          <div className="mt-12 sm:mt-14 border-t border-b border-zinc-200 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
            {profile.metrics.map((metric) => (
              <div key={metric.label} className="py-5 px-2 sm:px-6 first:pl-0 last:pr-0">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-zinc-600 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-zinc-200 bg-white overflow-hidden py-3 select-none"
        >
          <div className="flex w-max animate-marquee text-xs font-mono text-zinc-500 tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 px-3 whitespace-nowrap">
                <span>selected works</span>
                <span>·</span>
                <span>web development</span>
                <span>·</span>
                <span>ui/ux architecture</span>
                <span>·</span>
                <span>conversion landing pages</span>
                <span>·</span>
                <span>upwork &amp; fiverr partner</span>
                <span>·</span>
                <span>{profile.domain}</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Work Bento Grid */}
        <section id="work" className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono text-blue-700 font-medium">Selected Case Studies</div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
                Work built for clarity, speed, and measurable client results.
              </h2>
            </div>

            {/* Interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start"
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
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 ${
                      isActive
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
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
                className={`group text-left bg-white border border-zinc-200 hover:border-zinc-400 rounded-2xl overflow-hidden flex flex-col transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 ${
                  project.featured && activeCategory === 'All' ? 'lg:col-span-2' : 'col-span-1'
                }`}
              >
                <div className="w-full h-56 sm:h-64 overflow-hidden border-b border-zinc-200 transition-transform duration-200 group-hover:scale-[1.01]">
                  <ProjectArtwork
                    variant={project.visualVariant}
                    title={project.title}
                    featured={project.featured}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 font-mono tabular-nums">
                      <span>
                        {project.index} · {project.category} · {project.year}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-700 transition-colors shrink-0" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 group-hover:text-blue-700 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-4 text-xs">
                    <span className="text-zinc-500 truncate">{project.client}</span>
                    <span className="font-semibold text-blue-700 shrink-0 tabular-nums">
                      {project.outcome}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Services & Capabilities (Obsidian contrast rhythm) */}
        <section id="services" className="bg-zinc-950 text-zinc-100 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-zinc-800">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono text-blue-400">Core Capabilities</div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  Focused services built around clean delivery and lasting value.
                </h2>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-zinc-950 bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>Request a Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-b border-zinc-800">
              {profile.services.map((service, idx) => (
                <div
                  key={service.index}
                  className={`py-8 md:py-10 ${
                    idx % 2 === 0 ? 'md:pr-10 md:border-r md:border-zinc-800' : 'md:pl-10'
                  } ${idx < 2 ? 'md:border-b md:border-zinc-800' : ''}`}
                >
                  <div className="text-sm font-mono text-blue-400 tabular-nums">{service.index}</div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-2">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mt-3 max-w-lg">
                    {service.description}
                  </p>
                  <div className="mt-5 text-xs font-mono text-zinc-400">
                    {service.deliverables}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Platforms + Adjacent Client Testimonials */}
        <section id="platforms" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-12">
          <div className="space-y-2 max-w-2xl mb-10">
            <div className="text-xs font-mono text-blue-700 font-medium">
              Verified Profiles &amp; Hire Channels
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Collaborate directly or through trusted global freelance marketplaces.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-zinc-200 hover:border-blue-700 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>01 · Professional Network</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-700 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-zinc-950 group-hover:text-blue-700 transition-colors">
                  LinkedIn
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Career milestones, direct networking, long-term consulting roles, and client recommendations.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500 truncate">
                linkedin.com/in/khadiza-nitol-56a55b159
              </div>
            </a>

            <a
              href={profile.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-zinc-200 hover:border-blue-700 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>02 · Contract &amp; Hourly</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-700 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-zinc-950 group-hover:text-blue-700 transition-colors">
                  Upwork
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Hire with milestone protection for multi-week product builds, redesigns, and ongoing sprints.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500 truncate">
                upwork.com/freelancers/khadizanitol
              </div>
            </a>

            <a
              href={profile.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-zinc-200 hover:border-blue-700 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>03 · Scoped Packages</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-700 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-zinc-950 group-hover:text-blue-700 transition-colors">
                  Fiverr
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Fixed-scope landing pages, UI audits, and rapid turnaround deliverables with transparent tiers.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500 truncate">
                fiverr.com/sellers/khadiza_nitol
              </div>
            </a>
          </div>
        </section>

        {/* Testimonials (Adjacent to Platform Claims) */}
        <section id="testimonials" className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="border-t border-zinc-200 pt-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-mono text-blue-700 font-medium">Client Outcomes</div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 mt-1">
                  Feedback from teams I have partnered with.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {profile.testimonials.map((item) => (
                <article
                  key={item.author}
                  className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="text-xs font-mono text-zinc-500">
                      Via {item.platform}
                    </div>
                    <blockquote
                      className="text-lg sm:text-xl italic leading-snug text-zinc-900"
                      style={{ fontFamily: 'var(--font-serif-accent)' }}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 space-y-2">
                    <div className="text-xs font-medium text-blue-700">{item.outcome}</div>
                    <div>
                      <div className="text-sm font-semibold text-zinc-950">{item.author}</div>
                      <div className="text-xs text-zinc-500">
                        {item.role} · {item.company}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Interactive Brief */}
        <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="text-xs font-mono text-blue-700 font-medium">Start a Conversation</div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
                  Let&apos;s build something clear, fast, and reliable together.
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Share your goals, timeline, or existing link. I reply within 24 hours with a practical plan and clear scope.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-200">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-sm text-zinc-800 min-w-0">
                    <Mail className="w-4 h-4 text-zinc-500 shrink-0" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium hover:text-blue-700 truncate"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {emailCopied ? (
                      <Check className="w-3.5 h-3.5 text-blue-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-zinc-600">
                  <MapPin className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmitInquiry} className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="client-name" className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Ahmed"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
                  />
                </div>
                <div>
                  <label htmlFor="client-email" className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="project-scope" className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Project Scope
                  </label>
                  <select
                    id="project-scope"
                    value={projectScope}
                    onChange={(e) => setProjectScope(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
                  >
                    <option value="Custom Web Development">Custom Web Development</option>
                    <option value="UI/UX & Product Design">UI/UX &amp; Product Design</option>
                    <option value="Landing Page & Conversion">Landing Page &amp; Conversion</option>
                    <option value="Brand & Marketplace Assets">Brand &amp; Marketplace Assets</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget-range" className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Estimated Budget
                  </label>
                  <select
                    id="budget-range"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
                  >
                    <option value="Under $1,000">Under $1,000</option>
                    <option value="$1,000 – $3,000">$1,000 – $3,000</option>
                    <option value="$3,000 – $7,500">$3,000 – $7,500</option>
                    <option value="$7,500+ / Retainer">$7,500+ / Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="project-message" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Project Summary &amp; Timeline
                </label>
                <textarea
                  id="project-message"
                  rows={4}
                  required
                  placeholder="Tell me what you are building, your target launch window, and any links or references..."
                  value={projectMessage}
                  onChange={(e) => setProjectMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
                />
              </div>

              {formFeedback && (
                <p className="text-xs font-medium text-blue-700" role="status">
                  {formFeedback}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  <span>Send via Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {briefCopied ? (
                    <Check className="w-4 h-4 text-blue-700" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{briefCopied ? 'Brief Copied' : 'Copy Project Brief'}</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-zinc-900">{profile.name}</span>
            <span aria-hidden="true">·</span>
            <span>&copy; {new Date().getFullYear()} All rights reserved</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{profile.domain}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profile.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 transition-colors"
            >
              Upwork
            </a>
            <a
              href={profile.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 transition-colors"
            >
              Fiverr
            </a>
            <button
              type="button"
              onClick={() => setIsCustomizeOpen(true)}
              className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-blue-700 font-medium transition-colors whitespace-nowrap"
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
