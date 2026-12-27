import {
  curatedProjects,
  siteConfig,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface GitHubApiRepo {
  name: string;
  fork: boolean;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  homepage: string | null;
  has_pages: boolean;
  html_url: string;
  updated_at: string;
}

const EXCLUDED_REPOS = new Set([
  'devizzi/goeserene',
  'iizzii/hello-world',
  'iizzii/telegram-reporter',
  'iizzii/auto-recap-studio',
  'devizzi/devizzi.github.io',
]);

function inferCategory(repo: GitHubApiRepo): ProjectCategory {
  const haystack = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase();
  if (/(droid|sec|malware|pentest|frida|mobsf|keyboard|apk|exploit|article)/.test(haystack)) {
    return 'security-ai';
  }
  if (/(game|arena|unity|webgl|play|gram|puzzle|sim)/.test(haystack)) {
    return 'games-indie';
  }
  return '3d-pipelines';
}

function isPlayableUrl(url: string | undefined): boolean {
  if (!url) return false;
  return /(itch\.io|webgl|play|game|arcade)/i.test(url);
}

/**
 * Optional fallback live fetch against GitHub public API.
 * Enriches cached projects with fresh star counts / update dates and appends
 * any newly published non-fork repos that include a description or live demo.
 */
export async function syncLiveGitHubProjects(
  baseProjects: ProjectItem[] = curatedProjects
): Promise<{ projects: ProjectItem[]; syncedCount: number }> {
  const results = await Promise.all(
    siteConfig.github.accounts.map(async (account) => {
      const response = await fetch(
        `https://api.github.com/users/${account}/repos?per_page=100&sort=updated`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }
      );
      if (!response.ok) {
        throw new Error(`GitHub API ${response.status} for ${account}`);
      }
      const repos = (await response.json()) as GitHubApiRepo[];
      return { account, repos };
    })
  );

  const byRepoUrl = new Map<string, ProjectItem>();
  const merged = baseProjects.map((project) => {
    const clone = { ...project };
    if (clone.repoUrl) {
      byRepoUrl.set(clone.repoUrl.toLowerCase(), clone);
    }
    return clone;
  });

  let syncedCount = 0;

  for (const { account, repos } of results) {
    for (const repo of repos) {
      const slug = `${account}/${repo.name}`.toLowerCase();
      if (repo.fork || EXCLUDED_REPOS.has(slug)) continue;

      const existing = byRepoUrl.get(repo.html_url.toLowerCase());
      if (existing) {
        existing.stars = repo.stargazers_count;
        existing.updatedAt = repo.updated_at.slice(0, 10);
        if (repo.language) existing.primaryLanguage = repo.language;
        if (repo.topics && repo.topics.length > 0) {
          const mergedTopics = new Set([...existing.topics, ...repo.topics]);
          existing.topics = Array.from(mergedTopics).slice(0, 6);
        }
        syncedCount += 1;
        continue;
      }

      const pagesUrl = repo.has_pages
        ? `https://${account.toLowerCase()}.github.io/${repo.name}/`
        : undefined;
      const liveUrl = repo.homepage?.trim() || pagesUrl;

      // Exclude scratch repos with neither a description nor a live demo
      if (!repo.description?.trim() && !liveUrl) continue;

      merged.push({
        id: `${account.toLowerCase()}-${repo.name.toLowerCase()}`,
        name: repo.name,
        owner: account,
        category: inferCategory(repo),
        description: repo.description?.trim() || `Public project from ${account}.`,
        primaryLanguage: repo.language || 'Code',
        stars: repo.stargazers_count,
        topics: repo.topics?.slice(0, 5) ?? [],
        repoUrl: repo.html_url,
        liveUrl,
        isPlayable: isPlayableUrl(liveUrl),
        featured: false,
        source: 'github',
        updatedAt: repo.updated_at.slice(0, 10),
      });
      syncedCount += 1;
    }
  }

  return { projects: merged, syncedCount };
}
