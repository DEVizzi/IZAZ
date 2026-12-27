import {
  BookOpen,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Youtube,
} from 'lucide-react';
import { siteConfig, type PortfolioMode } from '../data/portfolioData';

interface FooterProps {
  mode: PortfolioMode;
  onModeChange: (mode: PortfolioMode) => void;
  onCopyText: (value: string, label: string) => void;
}

export function Footer({ mode, onModeChange, onCopyText }: FooterProps) {
  const resumeHref = `${import.meta.env.BASE_URL}${siteConfig.resume.filename}`;

  const socialLinks = [
    { label: 'GitHub (DEVizzi)', href: siteConfig.links.githubDevizzi, icon: Github },
    { label: 'GitHub (iizzii)', href: siteConfig.links.githubIizzii, icon: Github },
    { label: 'LinkedIn', href: siteConfig.links.linkedin, icon: Linkedin },
    { label: 'Medium', href: siteConfig.links.medium, icon: BookOpen },
    { label: 'YouTube Fiblets', href: siteConfig.links.youtubeFiblets, icon: Youtube },
    { label: 'YouTube Fiblets Kisse', href: siteConfig.links.youtubeKisse, icon: Youtube },
    { label: 'YouTube Out Alive', href: siteConfig.links.youtubeOutAlive, icon: Youtube },
    { label: 'YouTube TrapBlock', href: siteConfig.links.youtubeTrapBlock, icon: Youtube },
  ];

  return (
    <footer
      id="contact"
      className="border-t border-slate-800/80 bg-[#05070C]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="surface-card flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest uppercase accent-text">
              CONTACT // DIRECT CHANNEL
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-50">
              Let&apos;s connect on mobile security, AI automation, or 3D builds.
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Based in {siteConfig.location}. Reach out via email, download the sanitized resume PDF, or share a tailored view.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onCopyText(siteConfig.email, 'Email copied to clipboard')}
              className="accent-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <Copy className="h-4 w-4" />
              <span>Copy Email</span>
            </button>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#07090F] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white sm:text-sm"
            >
              <Mail className="h-4 w-4 accent-text" />
              <span>{siteConfig.email}</span>
            </a>

            {siteConfig.resume.enabled && (
              <a
                href={resumeHref}
                download={siteConfig.resume.filename}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#07090F] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--accent-border)] hover:text-white sm:text-sm"
              >
                <Download className="h-4 w-4 accent-text" />
                <span>Resume PDF</span>
              </a>
            )}
          </div>
        </div>

        {/* Social Links Grid */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-800/90 bg-[#0E131F]/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 accent-text" />
                  <span>{item.label}</span>
                  <ExternalLink className="h-3 w-3 text-slate-500" />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
            <span>Share view:</span>
            {(['security', 'creative', 'all'] as const).map((targetMode) => (
              <button
                key={targetMode}
                type="button"
                onClick={() => onModeChange(targetMode)}
                className={`cursor-pointer rounded px-1.5 py-0.5 transition-colors ${
                  mode === targetMode
                    ? 'bg-slate-800 text-slate-200'
                    : 'hover:text-slate-300'
                }`}
              >
                ?mode={targetMode}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-900 pt-6 font-mono text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Static zero-cost architecture.
          </p>
          <p>Built with Vite, React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
