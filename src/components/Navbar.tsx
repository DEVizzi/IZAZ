import { motion } from 'framer-motion';
import {
  BookOpen,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { siteConfig, type PortfolioMode } from '../data/portfolioData';

interface NavbarProps {
  mode: PortfolioMode;
  onModeChange: (mode: PortfolioMode) => void;
}

const MODE_OPTIONS: {
  id: PortfolioMode;
  label: string;
  shortLabel: string;
  icon: typeof ShieldCheck;
}[] = [
  { id: 'security', label: 'Security & Leadership', shortLabel: 'Security', icon: ShieldCheck },
  { id: 'creative', label: 'Creative Lab', shortLabel: 'Creative', icon: Sparkles },
  { id: 'all', label: 'All', shortLabel: 'All', icon: Layers },
];

export function Navbar({ mode, onModeChange }: NavbarProps) {
  const resumeHref = `${import.meta.env.BASE_URL}${siteConfig.resume.filename}`;
  const showResume =
    siteConfig.resume.enabled || siteConfig.resume.whenDisabled === 'disabled';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#07090F]/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:flex-nowrap sm:px-6">
        {/* Left: Monogram & Name */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="Izaz Haque — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0E131F] font-display text-xs font-bold tracking-tight text-slate-100 transition-colors group-hover:border-[var(--accent-primary)]">
            {siteConfig.initials}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold leading-tight text-slate-100">
              {siteConfig.name}
            </p>
            <p className="font-mono text-[10px] tracking-wider text-slate-400">
              {mode === 'security'
                ? 'SECURITY // AI'
                : mode === 'creative'
                  ? '3D LAB // GAMES'
                  : 'DUAL-MODE'}
            </p>
          </div>
        </a>

        {/* Center: Segmented Dual-Mode Toggle */}
        <nav
          aria-label="Portfolio mode switcher"
          className="order-3 flex w-full items-center justify-center sm:order-2 sm:w-auto"
        >
          <div
            role="tablist"
            aria-label="Portfolio focus mode"
            className="inline-flex w-full items-center rounded-full border border-slate-800/90 bg-[#0E131F]/95 p-1 sm:w-auto"
          >
            {MODE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isActive = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onModeChange(option.id)}
                  className={`relative flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:flex-initial sm:px-3.5 ${
                    isActive
                      ? 'text-[#07090F]'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-mode-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                      }}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10 hidden md:inline">{option.label}</span>
                  <span className="relative z-10 md:hidden">{option.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right: Quick Icons + Resume Download */}
        <div className="order-2 flex items-center gap-1.5 sm:order-3">
          <div className="flex items-center gap-0.5 rounded-full border border-slate-800/80 bg-[#0E131F]/70 p-0.5">
            <a
              href={siteConfig.links.githubDevizzi}
              target="_blank"
              rel="noreferrer"
              title="GitHub — DEVizzi (Security & Indie)"
              aria-label="GitHub DEVizzi"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-800/90 hover:text-slate-100"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.links.githubIizzii}
              target="_blank"
              rel="noreferrer"
              title="GitHub — iizzii (3D Pipelines & Automation)"
              aria-label="GitHub iizzii"
              className="flex h-7 items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-medium text-slate-400 transition-colors hover:bg-slate-800/90 hover:text-slate-100"
            >
              iizzii
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-800/90 hover:text-slate-100"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.links.medium}
              target="_blank"
              rel="noreferrer"
              title="Medium"
              aria-label="Medium"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-800/90 hover:text-slate-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              title={`Email ${siteConfig.email}`}
              aria-label="Email Izaz Haque"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-800/90 hover:text-slate-100"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          {showResume &&
            (siteConfig.resume.enabled ? (
              <a
                href={resumeHref}
                download={siteConfig.resume.filename}
                className="accent-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{siteConfig.resume.label}</span>
                <span className="lg:hidden">PDF</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Add public/Izaz_Haque_Resume.pdf and set siteConfig.resume.enabled = true in src/data/portfolioData.ts"
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-800 bg-[#0E131F] px-3 py-1.5 text-xs font-medium text-slate-500"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Resume PDF</span>
                <span className="lg:hidden">PDF</span>
              </button>
            ))}
        </div>
      </div>
    </header>
  );
}
