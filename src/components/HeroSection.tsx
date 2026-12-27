import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Share2,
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
  const showAvatarImage = siteConfig.avatar.enabled && !avatarFailed;

  const handleCopyEmail = () => {
    onCopyText(siteConfig.email, 'Email copied to clipboard');
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleCopyModeLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('mode', mode);
    onCopyText(url.toString(), `Copied ${mode} mode link`);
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090F] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          {/* Avatar + Identity + Headline */}
          <div className="flex-1">
            <div className="mb-5 flex flex-wrap items-center gap-4">
              {/* Squircle Portrait Frame with Stylized IH Monogram Fallback */}
              <div className="relative h-16 w-16 shrink-0 sm:h-20 sm:w-20">
                <div
                  aria-hidden="true"
                  className="absolute -inset-[2px] rounded-[20px] opacity-85"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  }}
                />
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[18px] bg-[#0B101B]">
                  {showAvatarImage ? (
                    <img
                      src={avatarSrc}
                      alt={siteConfig.avatar.alt}
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#0B101B] to-[#07090F]">
                      <span className="font-display text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
                        {siteConfig.initials}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 h-2 w-2 rounded-full"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="accent-badge inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase sm:text-[11px]">
                  <Terminal className="h-3 w-3" />
                  {heroCopy.eyebrow}
                </span>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                  <span className="font-display text-base font-semibold text-slate-100 sm:text-lg">
                    {siteConfig.name}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 accent-text" />
                    {siteConfig.location}
                  </span>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <h1 className="max-w-3xl font-display text-3xl font-bold leading-[1.12] tracking-tight text-slate-50 sm:text-4xl lg:text-[44px]">
                  {heroCopy.headline}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
                  {heroCopy.subheadline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary Hero Action Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="accent-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{siteConfig.email}</span>
              </button>

              {mode === 'security' ? (
                <button
                  type="button"
                  onClick={() => onModeChange('creative')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#0E131F]/90 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-300 sm:text-sm"
                >
                  <span>Explore Creative Lab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onModeChange('security')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#0E131F]/90 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 sm:text-sm"
                >
                  <span>View Security &amp; Leadership</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyModeLink}
                title={`Copy direct link to ?mode=${mode}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-800 bg-[#0E131F]/70 px-3.5 py-2 font-mono text-[11px] text-slate-400 transition-colors hover:border-slate-600 hover:text-slate-200"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>?mode={mode}</span>
              </button>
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
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-widest text-slate-500">
                  {metric.tag}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full opacity-75 transition-transform group-hover:scale-125"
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
