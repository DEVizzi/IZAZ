import { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Gamepad2,
  Github,
  Globe,
  RefreshCw,
  Star,
  Youtube,
} from 'lucide-react';
import {
  categoryLabels,
  curatedProjects,
  siteConfig,
  type PortfolioMode,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { syncLiveGitHubProjects } from '../lib/githubSync';

interface ProjectsShelfSectionProps {
  mode: PortfolioMode;
  onLaunchPlayable: (project: ProjectItem) => void;
}

type FilterKey = ProjectCategory | 'all';

const LANGUAGE_DOTS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  Java: '#B07219',
  Smali: '#22D3EE',
  'C# / Unity': '#9B4F96',
};

const CATEGORY_BADGE_STYLES: Record<ProjectCategory, string> = {
  'security-ai': 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  '3d-pipelines': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  'games-indie': 'border-violet-400/30 bg-violet-400/10 text-violet-300',
};

export function ProjectsShelfSection({
  mode,
  onLaunchPlayable,
}: ProjectsShelfSectionProps) {
  const [projects, setProjects] = useState<ProjectItem[]>(curatedProjects);
  const [activeFilter, setActiveFilter] = useState<FilterKey>(
    mode === 'security' ? 'security-ai' : 'all'
  );
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [syncMessage, setSyncMessage] = useState<string>('');

  useEffect(() => {
    if (mode === 'security') {
      setActiveFilter('security-ai');
    } else {
      setActiveFilter('all');
    }
  }, [mode]);

  useEffect(() => {
    if (!siteConfig.github.autoRefreshOnLoad) return;
    let cancelled = false;
    syncLiveGitHubProjects(curatedProjects)
      .then(({ projects: refreshed }) => {
        if (!cancelled) {
          setProjects(refreshed);
          setSyncState('synced');
        }
      })
      .catch(() => {
        // Stay on cached dataset
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleManualSync = async () => {
    if (syncState === 'syncing') return;
    setSyncState('syncing');
    setSyncMessage('');
    try {
      const { projects: refreshed, syncedCount } = await syncLiveGitHubProjects(curatedProjects);
      setProjects(refreshed);
      setSyncState('synced');
      setSyncMessage(`Synced ${syncedCount} live repos`);
    } catch {
      setSyncState('error');
      setSyncMessage('Using cached snapshot (API rate-limited)');
    }
  };

  const visibleProjects = useMemo(() => {
    const filtered =
      activeFilter === 'all'
        ? mode === 'creative'
          ? projects.filter((p) => p.category !== 'security-ai')
          : projects
        : projects.filter((p) => p.category === activeFilter);

    return [...filtered].sort((a, b) => {
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      if (b.stars !== a.stars) return b.stars - a.stars;
      return (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '');
    });
  }, [projects, activeFilter, mode]);

  const filterTabs: FilterKey[] =
    mode === 'creative'
      ? ['all', 'games-indie', '3d-pipelines', 'security-ai']
      : ['all', 'security-ai', '3d-pipelines', 'games-indie'];

  return (
    <section
      id="projects"
      className="border-t border-slate-800/70 bg-[#07090F]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest uppercase accent-text">
              {mode === 'creative'
                ? 'GAMES, PIPELINES & INDIE SHELF'
                : 'OPEN-SOURCE REPOSITORIES & INDIE BUILDS'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              {mode === 'creative'
                ? 'Games, Interactive Engines & Creative Repos'
                : 'Curated Builds from DEVizzi & iizzii'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Instant static snapshot of public repositories across{' '}
              <a
                href={siteConfig.links.githubDevizzi}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-slate-200 underline decoration-slate-600 underline-offset-4 hover:text-white"
              >
                DEVizzi
              </a>{' '}
              &amp;{' '}
              <a
                href={siteConfig.links.githubIizzii}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-slate-200 underline decoration-slate-600 underline-offset-4 hover:text-white"
              >
                iizzii
              </a>
              , paired with live YouTube channels and indie builds.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {syncMessage && (
              <span className="font-mono text-[11px] text-slate-400">
                {syncMessage}
              </span>
            )}
            <button
              type="button"
              onClick={handleManualSync}
              disabled={syncState === 'syncing'}
              title="Optionally query GitHub API to refresh live stars & newly public repos"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-800 bg-[#0E131F] px-3 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-100 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3 w-3 accent-text ${
                  syncState === 'syncing' ? 'animate-spin' : ''
                }`}
              />
              <span>{syncState === 'syncing' ? 'Syncing…' : 'Sync Live GitHub'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {filterTabs.map((key) => {
            const isSelected = activeFilter === key;
            const label =
              key === 'all' && mode === 'creative'
                ? 'Creative & Games'
                : categoryLabels[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                  isSelected
                    ? 'accent-badge font-semibold'
                    : 'border-slate-800 bg-[#0E131F] text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const langColor = LANGUAGE_DOTS[project.primaryLanguage] ?? '#94A3B8';
            return (
              <article
                key={project.id}
                className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${CATEGORY_BADGE_STYLES[project.category]}`}
                    >
                      {categoryLabels[project.category]}
                    </span>

                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      {project.owner ? (
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 text-slate-400">
                          {project.owner}
                        </span>
                      ) : (
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 text-slate-400">
                          Indie
                        </span>
                      )}
                      {project.stars > 0 && (
                        <span className="inline-flex items-center gap-1 text-amber-300">
                          <Star className="h-3 w-3 fill-amber-300" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-50">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="rounded border border-slate-800/90 bg-[#07090F] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: langColor }}
                      />
                      {project.primaryLanguage}
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.liveUrl && (
                        <button
                          type="button"
                          onClick={() => onLaunchPlayable(project)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                            project.isPlayable
                              ? 'bg-gradient-to-r from-amber-400 to-violet-500 text-[#07090F] hover:brightness-110'
                              : 'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-primary)] hover:brightness-110'
                          }`}
                        >
                          {project.isPlayable ? (
                            <>
                              <Gamepad2 className="h-3.5 w-3.5" />
                              <span>Play Now</span>
                            </>
                          ) : (
                            <>
                              <Globe className="h-3.5 w-3.5" />
                              <span>Live Preview</span>
                            </>
                          )}
                        </button>
                      )}

                      {project.channelUrl && (
                        <a
                          href={project.channelUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Watch ${project.channelHandle ?? project.name} on YouTube`}
                          className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-xs font-medium text-amber-200 transition-colors hover:border-amber-400/70 hover:text-amber-100"
                        >
                          <Youtube className="h-3.5 w-3.5 text-amber-400" />
                          <span>Channel</span>
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#07090F] px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Repo</span>
                          <ExternalLink className="h-3 w-3 text-slate-400" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
