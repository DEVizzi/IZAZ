import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Gamepad2, Globe, Loader2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface PlayableModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Full-screen responsive overlay for playable WebGL/HTML5/itch.io/GitHub Pages builds
 * with loading indicator and an "Open in New Tab" fallback.
 */
export function PlayableModal({ project, onClose }: PlayableModalProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!project) return;
    setLoaded(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && project.liveUrl && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} interactive preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060B]/88 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0E131F] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                {project.isPlayable ? (
                  <Gamepad2 className="h-4 w-4 text-amber-400" />
                ) : (
                  <Globe className="h-4 w-4 accent-text" />
                )}
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-100 sm:text-base">
                    {project.name}
                  </h3>
                  <p className="hidden font-mono text-[11px] text-slate-400 sm:block">
                    {project.liveUrl}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-[#07090F] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-[#07090F] text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded Viewport */}
            <div className="relative flex-1 bg-[#07090F]">
              {!loaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-slate-400">
                  <Loader2 className="h-6 w-6 animate-spin accent-text" />
                  <p className="font-mono text-xs">
                    Loading live build… If blocked by browser headers, use &ldquo;Open in New Tab&rdquo;.
                  </p>
                </div>
              )}
              <iframe
                src={project.liveUrl}
                title={project.name}
                onLoad={() => setLoaded(true)}
                allow="fullscreen; autoplay; gamepad; accelerometer; gyroscope"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
