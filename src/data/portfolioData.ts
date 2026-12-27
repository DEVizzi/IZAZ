export type PortfolioMode = 'security' | 'creative' | 'all';

export type ProjectCategory = 'security-ai' | '3d-pipelines' | 'games-indie';

export type ShortsChannelId = 'fiblets' | 'kisse';

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
  tag: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface CertificationItem {
  code: string;
  name: string;
  focus: string;
}

export interface ShortVideoSlot {
  id: string;
  title: string;
  hook: string;
  duration: string;
  eraTag: string;
  /**
   * TODO: Replace with YouTube Short ID (the 11-character ID after /shorts/).
   * Leave as null (or keep the placeholder prefix 'TODO_') to show a crisp
   * studio preview card until you paste the live YouTube Short ID.
   */
  youtubeId: string | null;
}

export interface ShortsChannel {
  id: ShortsChannelId;
  name: string;
  language: string;
  tagline: string;
  channelUrl: string;
  handle: string;
  accentLabel: string;
  shorts: ShortVideoSlot[];
}

export interface ProjectItem {
  id: string;
  name: string;
  owner?: 'DEVizzi' | 'iizzii';
  category: ProjectCategory;
  description: string;
  primaryLanguage: string;
  stars: number;
  topics: string[];
  repoUrl?: string;
  /**
   * Live interactive game/WebGL/HTML5/itch.io/GitHub Pages URL.
   * When `isPlayable` is true, renders a "Play Now" button that opens in the
   * full-screen playable modal overlay (with "Open in New Tab" fallback).
   * When `isPlayable` is false and `liveUrl` is set, renders a "Live Preview"
   * modal + external link.
   */
  liveUrl?: string;
  isPlayable?: boolean;
  featured?: boolean;
  source: 'github' | 'indie-highlight';
  updatedAt?: string;
}

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * Edit all links, Resume PDF toggle, Avatar photo toggle, Shorts IDs, and
 * featured projects from this single file.
 * ============================================================================
 */
export const siteConfig = {
  name: 'Izaz Haque',
  initials: 'IH',
  location: 'Bengaluru, India',
  email: 'izaz.haque246@gmail.com',

  /**
   * Profile portrait configuration.
   * Drop your portrait at `public/avatar.jpg` — if missing or if `enabled` is
   * false, the hero automatically renders a stylized `IH` monogram fallback.
   */
  avatar: {
    enabled: true,
    filename: 'avatar.jpg',
    alt: 'Izaz Haque portrait',
  },

  /**
   * Resume PDF download button in the top navigation bar.
   * 1. Add your PDF at `public/Izaz_Haque_Resume.pdf`
   * 2. Flip `enabled` to `true`
   * Set `whenDisabled` to `'hidden'` to hide the button completely until ready,
   * or `'disabled'` to show a graceful disabled state with tooltip.
   */
  resume: {
    enabled: false,
    filename: 'Izaz_Haque_Resume.pdf',
    label: 'Download Resume',
    whenDisabled: 'disabled' as 'disabled' | 'hidden',
  },

  /**
   * Optional GitHub live stats refresh.
   * Default is `false` on initial page load so the site renders instantaneously
   * with zero GitHub API calls or rate-limit risk. Users can still click the
   * manual "Sync GitHub" button in the projects section when desired.
   */
  github: {
    accounts: ['DEVizzi', 'iizzii'] as const,
    autoRefreshOnLoad: false,
    snapshotDate: '2026-12-27',
  },

  /**
   * Public social & channel links.
   * TODO: Verify LinkedIn, Medium, and YouTube handles match your exact URLs.
   */
  links: {
    githubDevizzi: 'https://github.com/DEVizzi',
    githubIizzii: 'https://github.com/iizzii',
    linkedin: 'https://www.linkedin.com/in/izaz-haque/', // TODO: Replace with exact LinkedIn profile URL
    medium: 'https://medium.com/@izazhaque', // TODO: Replace with exact Medium profile URL
    youtubeFiblets: 'https://www.youtube.com/@Fiblets', // TODO: Replace with exact Fiblets YouTube channel URL
    youtubeKisse: 'https://www.youtube.com/@Kisse', // TODO: Replace with exact Kisse YouTube channel URL
  },

  hero: {
    security: {
      eyebrow: 'ANDROID SECURITY // AI WORKFLOW ARCHITECTURE',
      headline:
        'Android Malware Reverse Engineering Lead & AI Workflow Automation Architect',
      subheadline:
        'Leading malware reverse engineering teams protecting the Android ecosystem, building autonomous LLM analysis pipelines, and scaling mobile offensive security across 500+ enterprise & OEM engagements.',
    },
    creative: {
      eyebrow: 'CREATIVE LAB // 3D SHORTS, PIPELINES & GAMES',
      headline:
        'Security Leader by Day. Procedural 3D Filmmaker, Toolmaker & Game Builder by Night.',
      subheadline:
        'Designing zero-cost procedural 3D storytelling pipelines in Blender, Three.js, and Remotion — pairing local Kokoro TTS and Whisper kinetic captions with indie games and interactive experiments.',
    },
    all: {
      eyebrow: 'DUAL-MODE ENGINEER // SECURITY LEADERSHIP + CREATIVE LAB',
      headline:
        'Android Security & AI Automation Lead — and Procedural 3D Creative Engineer',
      subheadline:
        'Unifying 14+ years of mobile binary reversing and AI security automation with late-night procedural 3D animated Shorts, custom render pipelines, and indie builds.',
    },
  },
} as const;

export const impactMetrics: MetricItem[] = [
  {
    value: '14+ Years',
    label: 'Mobile Security & Leadership',
    detail: 'Binary reversing, offensive mobile security & engineering org leadership',
    tag: 'TENURE',
  },
  {
    value: '17+ Engineers',
    label: 'Malware & RE Org Led',
    detail: 'Specialized framework-aligned pods defending the Android/Play ecosystem',
    tag: 'ORG SCALE',
  },
  {
    value: '500+ Apps',
    label: 'Enterprise & OEM Assessments',
    detail: 'Deep Android, iOS, JNI/NDK, and custom OEM firmware security evaluations',
    tag: 'ASSESSMENTS',
  },
  {
    value: '9+ Pipelines',
    label: 'AI Threat & Telemetry Systems',
    detail: 'Autonomous deconvolution, rule-synthesis & operational governance workflows',
    tag: 'AUTOMATION',
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'goc',
    organization: 'Google Operations Center (GOC)',
    role: 'Team Lead, Innovation & Workflow Automation',
    period: 'Sep 2025 – Present',
    location: 'Bengaluru, India',
    badge: 'CURRENT',
    summary:
      'Leading a 17-member Android reverse engineering and malware analysis organization while architecting autonomous AI analysis and telemetry pipelines.',
    highlights: [
      'Leads a 17-member reverse engineering & malware analysis organization protecting the Android/Play ecosystem.',
      'Architected 9 automated malware deconvolution, rule-synthesis, and operational telemetry pipelines eliminating manual triage bottlenecks.',
      'Built specialized reverse-engineering workflows for obfuscated Unity (IL2CPP/Mono), Flutter, Cocos, and Native C++/NDK binaries, plus automated illicit Real-Money Gambling (RMG) APK/WebView threat filtering.',
      'Spearheaded LLM-augmented reverse engineering agents, centralized APK/domain threat clustering, closed-loop triage efficacy auditing, and governance telemetry reclaiming 10+ engineering hours weekly.',
      'Restructured analysis into framework-aligned pods and founded an internal technical teardown forum (G! Idea).',
    ],
    tags: [
      'Android Malware RE',
      'IL2CPP / Flutter / NDK',
      'LLM Agents',
      'Rule Synthesis',
      '17-Member Org',
    ],
  },
  {
    id: 'synopsys',
    organization: 'Synopsys',
    role: 'Mobile Practice Lead | Associate Principal Consultant',
    period: '2017 – 2025',
    location: 'Bengaluru, India',
    badge: '8 YEARS',
    summary:
      'Directed global mobile offensive security delivery across 500+ assessments, OEM firmware research, and LLM-driven threat intelligence tooling.',
    highlights: [
      'Directed global mobile offensive security operations across 8 direct and 60+ matrixed engineers over 500+ mobile and embedded assessments.',
      'Led deep-dive Android binary, JNI/NDK, and custom OEM firmware (OPPO) reverse engineering using Ghidra and IDA Pro.',
      'Architected DroidSecGPT (LLM + LangChain multi-agent threat intelligence & IOC extraction pipeline).',
      'Multiple "Vulnerability of the Month" (VOM), Star, and ACE Awards; Nullcon speaker/representative, offensive CTF architect, and global Android/iOS binary security curriculum author.',
    ],
    tags: [
      'Ghidra & IDA Pro',
      'OEM Firmware (OPPO)',
      'DroidSecGPT',
      'Nullcon Speaker',
      'CTF Architect',
    ],
  },
  {
    id: 'tcs',
    organization: 'TCS | Digital Enterprise Security & Solutions',
    role: 'Mobile Pentesting & Mobile App Development',
    period: '2013 – 2017',
    location: 'India',
    badge: 'FOUNDATION',
    summary:
      'Combined mobile security research, automated vulnerability scanning, secure banking modules, and published Android & Unity3D builds.',
    highlights: [
      'Created App Patrol, a Python-based automated Android/iOS vulnerability scanner.',
      'Built an Invisible Keyboard proof-of-concept demonstrating Android Cloak & Dagger UI attacks.',
      'Engineered a secure Android payment module for the Commonwealth Bank of Australia (CBA).',
      'Published multiple Android Studio & Unity3D apps/games on Google Play; TCS Innovator Award recipient.',
    ],
    tags: [
      'App Patrol',
      'Cloak & Dagger PoC',
      'Android Payments (CBA)',
      'Unity3D & Google Play',
      'TCS Innovator Award',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 're-offsec',
    title: 'Reverse Engineering & Offensive Security',
    subtitle: 'Binary dissection, runtime instrumentation & mobile exploitation',
    skills: [
      'Ghidra',
      'IDA Pro',
      'Frida',
      'JADX',
      'Apktool',
      'MobSF',
      'Burp Suite',
      'OWASP MASVS/MSTG',
      'ARM/NDK',
      'Smali',
      'Firmware Analysis',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & Security Automation',
    subtitle: 'Autonomous triage agents, static/dynamic pipelines & signal detection',
    skills: [
      'LLM Agents',
      'LangChain',
      'Gemini',
      'Python',
      'SAST/DAST Pipelines',
      'Anomaly Detection',
    ],
  },
  {
    id: 'leadership',
    title: 'Engineering Leadership',
    subtitle: 'Pod architecture, measurable governance & offensive security culture',
    skills: [
      'Org Scaling',
      'OKRs/KPIs',
      'Threat Strategy',
      'CTFs & Mentorship',
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    code: 'CLLMSE',
    name: 'Certified LLM Security Expert',
    focus: 'Advanced adversarial LLM assessment, agentic threat modeling & defensive guardrails',
  },
  {
    code: 'CLLMSP',
    name: 'Certified LLM Security Professional',
    focus: 'Secure design, prompt/tool-injection hardening & enterprise AI governance',
  },
];

export const education = {
  degree: 'B.E. in Computer Science',
  institution: 'New Horizon College of Engineering',
  period: '2008 – 2012',
  honors: 'First Class with Distinction',
};

/**
 * ============================================================================
 * CREATIVE LAB: PROCEDURAL 3D ANIMATED SHORTS CHANNELS
 * Paste each live 11-character YouTube Short ID into `youtubeId` below.
 * Lite YouTube Embeds load static thumbnails first and mount iframes only on click.
 * ============================================================================
 */
export const shortsChannels: Record<ShortsChannelId, ShortsChannel> = {
  fiblets: {
    id: 'fiblets',
    name: 'Fiblets',
    language: 'English',
    tagline: 'Bite-sized procedural 3D historical & strange-true-story Shorts crafted with automated diorama pipelines.',
    channelUrl: siteConfig.links.youtubeFiblets,
    handle: '@Fiblets',
    accentLabel: 'EN // 9:16 3D SHORTS',
    shorts: [
      {
        id: 'fiblets-01',
        title: 'The Forgotten Signal Beneath the Ice',
        hook: 'Miniature Blender EEVEE diorama + kinetic Whisper captions',
        duration: '0:48',
        eraTag: 'HISTORY // 3D',
        youtubeId: null, // TODO: Replace with YouTube Short ID (e.g. 'dQw4w9WgXcQ')
      },
      {
        id: 'fiblets-02',
        title: 'How One Map Error Built a Phantom Island',
        hook: 'Procedural camera flythrough & local Kokoro narration',
        duration: '0:54',
        eraTag: 'CARTOGRAPHY',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
      {
        id: 'fiblets-03',
        title: 'The Clockwork Automaton That Fooled Europe',
        hook: 'Stylized low-poly storytelling rendered at 9:16',
        duration: '0:52',
        eraTag: 'INVENTION',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
      {
        id: 'fiblets-04',
        title: '48 Hours Inside the Strange Radio Bunker',
        hook: 'Automated lighting rig, SFX layering & Remotion compositing',
        duration: '0:45',
        eraTag: 'TRUE STORY',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
    ],
  },
  kisse: {
    id: 'kisse',
    name: 'Kisse',
    language: 'Hindi',
    tagline: 'Procedural 3D historical stories & untold mysteries narrated in crisp, high-retention Hindi Shorts.',
    channelUrl: siteConfig.links.youtubeKisse,
    handle: '@Kisse',
    accentLabel: 'HI // 9:16 3D SHORTS',
    shorts: [
      {
        id: 'kisse-01',
        title: 'Ankahi Kahani: The Vanished Caravan',
        hook: 'Hindi voiceover + word-timed kinetic subtitles in 3D scenes',
        duration: '0:51',
        eraTag: 'ITIHAAS // 3D',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
      {
        id: 'kisse-02',
        title: 'Woh Rahasyamayi Qila Jahan Waqt Ruk Gaya',
        hook: 'Stylized miniature fort built procedurally in Blender',
        duration: '0:56',
        eraTag: 'MYSTERY',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
      {
        id: 'kisse-03',
        title: 'Ek Galti Jisne Itihaas Badal Diya',
        hook: 'Fast-cut 3D micro-movie rendered via automated pipeline',
        duration: '0:47',
        eraTag: 'UNTOLD TALE',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
      {
        id: 'kisse-04',
        title: 'Samundar Ke Neeche Daba Shehar',
        hook: 'Volumetric lighting, spatial narration & dynamic typography',
        duration: '0:53',
        eraTag: 'LEGEND',
        youtubeId: null, // TODO: Replace with YouTube Short ID
      },
    ],
  },
};

export const pipelineSpotlight = {
  name: 'OUT-ALIVE',
  owner: 'iizzii' as const,
  repoUrl: 'https://github.com/iizzii/OUT-ALIVE',
  companionRepoUrl: 'https://github.com/iizzii/fiblets',
  eyebrow: 'ENGINEERING BEHIND THE REELS // ZERO-COST 3D FACTORY',
  headline: 'Procedural 3D Storytelling & Autonomous Shorts Pipeline',
  description:
    'Built to take a verified historical or strange true story from structured script to a fully lit, narrated, and captioned 9:16 vertical 3D Short — running locally and on free CI with zero recurring SaaS render bills.',
  stages: [
    { step: '01', title: 'Story & Scene Graph', detail: 'Structured beat JSON & camera cues' },
    { step: '02', title: 'Blender / Three.js / Remotion', detail: 'Procedural miniature 3D dioramas (EEVEE) & motion graphics' },
    { step: '03', title: 'Local Kokoro TTS', detail: 'Zero-cost expressive neural voice synthesis' },
    { step: '04', title: 'Whisper Kinetic Captions', detail: 'Word-level forced alignment & rhythmic typography' },
  ],
  stack: ['Blender (EEVEE)', 'Three.js', 'Remotion', 'Kokoro TTS', 'Whisper', 'Python', 'TypeScript', 'FFmpeg'],
};

/**
 * ============================================================================
 * CURATED PUBLIC REPOSITORIES (DEVizzi + iizzii) & INDIE HIGHLIGHTS
 * Snapshot inspected from GitHub Public API on 2026-12-27.
 * Excluded empty forks / undescribed scratch repos without live demos:
 *   - DEVizzi/GoeSerene (no description or live demo)
 *   - iizzii/toontooncastle (fork of DEVizzi/toontooncastle)
 *   - iizzii/Telegram-reporter (no description or live demo)
 *   - iizzii/auto-recap-studio (no description or live demo)
 *   - iizzii/Hello-World (2015 starter repo)
 * ============================================================================
 */
export const curatedProjects: ProjectItem[] = [
  // --- SECURITY & AI ---
  {
    id: 'devizzi-droidsecgpt',
    name: 'DroidSecGPT',
    owner: 'DEVizzi',
    category: 'security-ai',
    description:
      'AI-augmented Android malware analysis and pentesting framework automating static code review, YARA pattern matching across Java/Smali/ELF, native binary analysis, and LLM-powered vulnerability explanation.',
    primaryLanguage: 'Smali',
    stars: 4,
    topics: ['android-security', 'malware-analysis', 'llm', 'yara', 'pentest'],
    repoUrl: 'https://github.com/DEVizzi/DroidSecGPT',
    featured: true,
    source: 'github',
    updatedAt: '2026-09-21',
  },
  {
    id: 'devizzi-invisible-keyboard',
    name: 'Invisible-Keyboard',
    owner: 'DEVizzi',
    category: 'security-ai',
    description:
      'Android Cloak & Dagger UI attack proof-of-concept rendering a toggleable visible/invisible Nexus 5 keyboard overlay grid to demonstrate tapjacking and stealth input capture risks.',
    primaryLanguage: 'Java',
    stars: 10,
    topics: ['android', 'cloak-and-dagger', 'ui-redressing', 'security-poc'],
    repoUrl: 'https://github.com/DEVizzi/Invisible-Keyboard',
    featured: true,
    source: 'github',
    updatedAt: '2026-08-26',
  },
  {
    id: 'devizzi-proofdroid',
    name: 'ProofDroid',
    owner: 'DEVizzi',
    category: 'security-ai',
    description:
      'Open-source Android exploitability verifier: runs MobSF static analysis on an APK, then executes the app on a headless emulator to prove real exploitability with ranked evidence (screenshots, logcat, command output).',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['android-security', 'apk', 'frida', 'mobsf', 'pentest'],
    repoUrl: 'https://github.com/DEVizzi/ProofDroid',
    liveUrl: 'https://devizzi.github.io/ProofDroid/',
    isPlayable: false,
    featured: true,
    source: 'github',
    updatedAt: '2026-11-10',
  },
  {
    id: 'iizzii-medium-article-automation',
    name: 'Medium-Article-Automation',
    owner: 'iizzii',
    category: 'security-ai',
    description:
      'GitHub Actions–driven autonomous technical publishing pipeline that researches, outlines, validates, illustrates, and publishes a daily Security Engineering deep-dive article.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['security-engineering', 'ai-automation', 'github-actions', 'publishing'],
    repoUrl: 'https://github.com/iizzii/Medium-Article-Automation',
    liveUrl: 'https://iizzii.github.io/Medium-Article-Automation/',
    isPlayable: false,
    featured: false,
    source: 'github',
    updatedAt: '2026-10-02',
  },
  {
    id: 'indie-app-patrol',
    name: 'App Patrol',
    category: 'security-ai',
    description:
      'Python-based automated Android & iOS static/dynamic vulnerability scanner built to accelerate mobile pentesting triage and OWASP MASVS checks.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['android', 'ios', 'owasp-masvs', 'scanner', 'mobile-security'],
    featured: false,
    source: 'indie-highlight',
  },

  // --- 3D & AUTOMATION PIPELINES ---
  {
    id: 'iizzii-out-alive',
    name: 'OUT-ALIVE',
    owner: 'iizzii',
    category: '3d-pipelines',
    description:
      'Procedural 3D vertical Shorts studio for strange true stories — stylized miniature dioramas built in Blender (EEVEE), voiced locally with Kokoro TTS + Whisper word-level kinetic captions, and automated publishing.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['blender', '3d-pipeline', 'kokoro-tts', 'whisper', 'shorts'],
    repoUrl: 'https://github.com/iizzii/OUT-ALIVE',
    featured: true,
    source: 'github',
    updatedAt: '2026-12-09',
  },
  {
    id: 'iizzii-fiblets',
    name: 'fiblets',
    owner: 'iizzii',
    category: '3d-pipelines',
    description:
      'TypeScript + Remotion automated short-form video studio with Cloudflare worker integrations and local batch rendering orchestration for rapid vertical storytelling.',
    primaryLanguage: 'TypeScript',
    stars: 0,
    topics: ['remotion', 'typescript', 'video-automation', 'shorts'],
    repoUrl: 'https://github.com/iizzii/fiblets',
    featured: true,
    source: 'github',
    updatedAt: '2026-12-19',
  },
  {
    id: 'iizzii-trapblockhq',
    name: 'TrapBlockHQ',
    owner: 'iizzii',
    category: '3d-pipelines',
    description:
      'Zero-cost GitHub Actions pipeline transforming verified scam, phishing, AI voice-cloning, and cyber-hack alerts into fast-cut, low-poly blocky 3D micro-movies (9:16 Shorts & 16:9 compilations).',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['cybersecurity-awareness', 'low-poly-3d', 'github-actions', 'shorts'],
    repoUrl: 'https://github.com/iizzii/TrapBlockHQ',
    featured: true,
    source: 'github',
    updatedAt: '2026-12-13',
  },
  {
    id: 'devizzi-comment-civilization',
    name: 'comment-civilization',
    owner: 'DEVizzi',
    category: '3d-pipelines',
    description:
      '100% automated zero-cost daily 9:16 vertical video pipeline turning audience comment wars into serialized procedural episodes for Comment Civilization (@CommentCiv).',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['procedural-video', 'zero-cost', 'automation', 'reels'],
    repoUrl: 'https://github.com/DEVizzi/comment-civilization',
    featured: false,
    source: 'github',
    updatedAt: '2026-12-01',
  },
  {
    id: 'devizzi-toontooncastle',
    name: 'toontooncastle',
    owner: 'DEVizzi',
    category: '3d-pipelines',
    description:
      'Crazy Animal Stories — automated stylized character storytelling and multi-scene vertical animation pipeline.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['animation', 'storytelling', 'python', 'shorts'],
    repoUrl: 'https://github.com/DEVizzi/toontooncastle',
    featured: false,
    source: 'github',
    updatedAt: '2026-11-29',
  },

  // --- GAMES & INDIE BUILDS ---
  {
    id: 'devizzi-call-it-arena',
    name: 'call-it-arena',
    owner: 'DEVizzi',
    category: 'games-indie',
    description:
      'Automated interactive guessing & physics simulation Shorts/Reels engine generating high-retention 1080×1920 30fps physics duels and "call it before the reveal" arenas.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['physics-sim', 'interactive', 'procedural-games', 'automation'],
    repoUrl: 'https://github.com/DEVizzi/call-it-arena',
    // TODO: Add live WebGL/HTML5 URL and set isPlayable: true when web build is deployed
    featured: true,
    source: 'github',
    updatedAt: '2026-11-14',
  },
  {
    id: 'devizzi-plantgram',
    name: 'Plantgram',
    owner: 'DEVizzi',
    category: 'games-indie',
    description:
      'Indie automated botanical visual & micro-content app pairing curated plant visuals, history deduplication, and scheduled publishing.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['indie-build', 'automation', 'python'],
    repoUrl: 'https://github.com/DEVizzi/plantgram',
    // Note: GitHub homepage https://plantgram-eta.vercel.app currently returns 404; re-enable liveUrl once redeployed
    featured: false,
    source: 'github',
    updatedAt: '2026-10-24',
  },
  {
    id: 'devizzi-quotegram',
    name: 'Quotegram',
    owner: 'DEVizzi',
    category: 'games-indie',
    description:
      'Automated short happy quotes visual & audio reel maker combining FFmpeg typography, curated ambient tracks, voiceover hooks, and cross-platform social publishing.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['ffmpeg', 'indie-build', 'social-automation', 'reels'],
    repoUrl: 'https://github.com/DEVizzi/quotegram',
    featured: false,
    source: 'github',
    updatedAt: '2026-10-24',
  },
  {
    id: 'indie-unity-play-games',
    name: 'Unity3D & Android Play Store Builds',
    category: 'games-indie',
    description:
      'Collection of self-published indie Android Studio apps and Unity3D mobile games shipped to Google Play — exploring arcade physics, touch controls, and mobile shader optimization.',
    primaryLanguage: 'C# / Unity',
    stars: 0,
    topics: ['unity3d', 'c-sharp', 'android-studio', 'google-play', 'indie-games'],
    // TODO: Add your itch.io / WebGL GitHub Pages URL here and set `isPlayable: true` to enable the in-page "Play Now" modal!
    // liveUrl: 'https://devizzi.github.io/your-webgl-game/',
    // isPlayable: true,
    featured: true,
    source: 'indie-highlight',
  },
];

export const categoryLabels: Record<ProjectCategory | 'all', string> = {
  all: 'All Builds',
  'security-ai': 'Security & AI',
  '3d-pipelines': '3D & Automation Pipelines',
  'games-indie': 'Games & Indie Builds',
};
