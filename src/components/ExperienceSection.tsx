import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, ChevronsUpDown, Shield } from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set([experienceTimeline[0].id])
  );

  const allExpanded = expandedIds.size === experienceTimeline.length;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set([experienceTimeline[0].id]));
    } else {
      setExpandedIds(new Set(experienceTimeline.map((item) => item.id)));
    }
  };

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest uppercase accent-text">
            01 // CAREER TIMELINE
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Security Engineering &amp; Leadership Experience
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-800 bg-[#0E131F] px-3.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-100"
        >
          <ChevronsUpDown className="h-3.5 w-3.5 accent-text" />
          <span>{allExpanded ? 'Collapse Archive' : 'Expand All Roles'}</span>
        </button>
      </div>

      <div className="relative space-y-4">
        {/* Vertical Timeline Spine on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-[23px] top-6 hidden w-px bg-gradient-to-b from-[var(--accent-primary)]/50 via-slate-800 to-transparent sm:block"
        />

        {experienceTimeline.map((item, idx) => {
          const isOpen = expandedIds.has(item.id);
          return (
            <div key={item.id} className="relative sm:pl-14">
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className="absolute left-3 top-6 hidden h-6 w-6 items-center justify-center rounded-full border bg-[#07090F] sm:flex"
                style={{
                  borderColor:
                    idx === 0 ? 'var(--accent-primary)' : 'rgba(148, 163, 184, 0.3)',
                }}
              >
                {idx === 0 ? (
                  <Shield className="h-3 w-3 accent-text" />
                ) : (
                  <Briefcase className="h-3 w-3 text-slate-400" />
                )}
              </div>

              <article
                className={`surface-card rounded-2xl transition-colors ${
                  isOpen ? 'border-[var(--accent-border)]' : 'surface-card-interactive'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="accent-badge rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider">
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {item.period}
                      </span>
                      <span className="text-slate-700">•</span>
                      <span className="font-mono text-xs text-slate-500">
                        {item.location}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-slate-50 sm:text-xl">
                      {item.organization}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium accent-text">
                      {item.role}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.summary}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-[#07090F]/80 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 border-[var(--accent-border)] text-slate-100' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-800/80 px-5 pb-6 pt-4 sm:px-6">
                        <ul className="space-y-2.5">
                          {item.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: 'var(--accent-primary)' }}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-800 bg-[#07090F]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
