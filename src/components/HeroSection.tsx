import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Github,
  Globe2,
  Linkedin,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  impactMetrics,
  siteConfig,
  type PortfolioMode,
} from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';

interface HeroSectionProps {
  mode: PortfolioMode;
  onModeChange: (mode: PortfolioMode) => void;
  onCopyText: (value: string, label: string) => void;
}

export function HeroSection({ mode, onModeChange, onCopyText }: HeroSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const heroCopy = siteConfig.hero[mode];
  const avatarSrc = `${import.meta.env.BASE_URL}${siteConfig.avatar.filename}`;
  const resumeHref = `${import.meta.env.BASE_URL}${siteConfig.resume.filename}`;
  const showAvatarImage = siteConfig.avatar.enabled && !avatarFailed;

  const handleCopyEmail = () => {
    onCopyText(siteConfig.email, 'Email copied to clipboard');
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleCopyModeLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('mode', mode);
    onCopyText(url.toString(), `Copied ?mode=${mode} share link`);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-telemetry-grid"
    >
      <HeroCanvas mode={mode} />

      {/* Bottom fade vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07090F] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Eyebrow, Dynamic Headline, Summary & Actions */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="accent-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-wider uppercase sm:text-[11px]">
                <Terminal className="h-3 w-3" />
                {heroCopy.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800/90 bg-[#0E131F]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                <MapPin className="h-3 w-3 accent-text" />
                {siteConfig.location}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-slate-50 sm:text-4xl lg:text-[46px]">
                  {heroCopy.headline}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
                  {heroCopy.subheadline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTA Row */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {siteConfig.resume.enabled && (
                <a
                  href={resumeHref}
                  download={siteConfig.resume.filename}
                  className="accent-btn inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-700/80 bg-[#0E131F]/90 px-4 py-2.5 text-xs font-medium text-slate-100 transition-colors hover:border-[var(--accent-border)] hover:text-white sm:text-sm"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 accent-text" />
                ) : (
                  <Copy className="h-3.5 w-3.5 accent-text" />
                )}
                <span>{siteConfig.email}</span>
              </button>

              {mode === 'security' ? (
                <button
                  type="button"
                  onClick={() => onModeChange('creative')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-xs font-medium text-amber-200 transition-colors hover:border-amber-400/70 hover:bg-amber-400/15 sm:text-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>Creative Lab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onModeChange('security')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/70 hover:bg-cyan-400/15 sm:text-sm"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Security &amp; Leadership</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyModeLink}
                title={`Copy direct entry link (?mode=${mode})`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-800 bg-[#0E131F]/70 px-3 py-2.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-slate-600 hover:text-slate-200"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>?mode={mode}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Executive Portrait Spotlight Card */}
          <div className="lg:col-span-4">
            <div className="surface-card relative overflow-hidden rounded-3xl p-5 shadow-2xl">
              {/* Top Mode Accent Hairline */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                }}
              />

              <div className="flex items-center gap-4">
                {/* Squircle Portrait with Stylized IH Fallback */}
                <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-[2px] rounded-[22px] opacity-90"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    }}
                  />
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#0B101B]">
                    {showAvatarImage ? (
                      <img
                        src={avatarSrc}
                        alt={siteConfig.avatar.alt}
                        onError={() => setAvatarFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#0B101B] to-[#07090F]">
                        <span className="font-display text-3xl font-bold tracking-tight text-slate-100">
                          {siteConfig.initials}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="font-display text-xl font-bold text-slate-50">
                    {siteConfig.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium accent-text">
                    Team Lead • GOC Bengaluru
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-slate-400">
                    <Globe2 className="h-3 w-3 text-slate-500" />
                    <span>{siteConfig.languages.join(' · ')}</span>
                  </div>
                </div>
              </div>

              {/* Dual-Identity Telemetry Strip */}
              <div className="mt-4 space-y-2 rounded-2xl border border-slate-800/80 bg-[#07090F]/80 p-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[10px] tracking-wider text-cyan-400 uppercase">
                    DAY // SECURITY
                  </span>
                  <span className="truncate font-medium text-slate-200">
                    Android Malware RE &amp; AI Pipelines
                  </span>
                </div>
                <div className="h-px bg-slate-800/80" />
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[10px] tracking-wider text-amber-400 uppercase">
                    NIGHT // LAB
                  </span>
                  <span className="truncate font-medium text-slate-200">
                    12 YouTube Channels • 3D &amp; Games
                  </span>
                </div>
              </div>

              {/* Verified Quick Profiles */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#07090F]/85 px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 accent-text" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={siteConfig.links.medium}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#07090F]/85 px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5 accent-text" />
                  <span>Medium</span>
                </a>
                <a
                  href={siteConfig.links.githubDevizzi}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#07090F]/85 px-2.5 py-2 font-mono text-[11px] text-slate-300 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                >
                  <Github className="h-3.5 w-3.5 accent-text" />
                  <span>DEVizzi</span>
                </a>
                <a
                  href={siteConfig.links.githubIizzii}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#07090F]/85 px-2.5 py-2 font-mono text-[11px] text-slate-300 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                >
                  <Github className="h-3.5 w-3.5 accent-secondary-text" />
                  <span>iizzii</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Impact Bento Metric Cards */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {impactMetrics.map((metric, idx) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="surface-card surface-card-interactive group relative overflow-hidden rounded-2xl p-4 sm:p-5"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, var(--accent-primary), transparent)',
                }}
              />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-widest text-slate-500">
                  {metric.tag}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full opacity-80 transition-transform group-hover:scale-125"
                  style={{
                    backgroundColor:
                      idx % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                  }}
                />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-[26px]">
                <span className="accent-gradient-text">{metric.value}</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-200">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
