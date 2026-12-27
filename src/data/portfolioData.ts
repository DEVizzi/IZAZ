export type PortfolioMode = 'security' | 'creative' | 'all';

export type ProjectCategory = 'security-ai' | '3d-pipelines' | 'games-indie';

export type ShortsChannelId = 'fiblets' | 'kisse' | 'out-alive' | 'trapblock';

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

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  honors: string;
}

export interface ShortVideoSlot {
  id: string;
  title: string;
  hook: string;
  eraTag: string;
  /**
   * 11-character YouTube Short ID.
   * Lite YouTube Embeds load static thumbnails first and mount iframes only on click.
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

export interface CreatorChannelSummary {
  id: string;
  name: string;
  handle: string;
  url: string;
  niche: string;
  category: '3D Shorts' | 'Interactive Arena' | 'Security' | 'Visual Stories';
  repoSlug?: string;
  repoUrl?: string;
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
   * When `isPlayable` is true, renders a "Play Now" button opening the full-screen modal.
   * When `isPlayable` is false and `liveUrl` is set, renders a "Live Preview" modal.
   */
  liveUrl?: string;
  isPlayable?: boolean;
  /** Optional associated YouTube channel URL for automated video pipelines */
  channelUrl?: string;
  channelHandle?: string;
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
  languages: ['English', 'Hindi', 'Bengali'],

  /**
   * Profile portrait configuration (`public/avatar.jpg`).
   * Automatically falls back to the stylized `IH` monogram if missing or disabled.
   */
  avatar: {
    enabled: true,
    filename: 'avatar.jpg',
    alt: 'Izaz Haque — Android Security Lead & Creative Engineer',
  },

  /**
   * OpSec-sanitized Resume PDF (`public/Izaz_Haque_Resume.pdf`).
   */
  resume: {
    enabled: true,
    filename: 'Izaz_Haque_Resume.pdf',
    label: 'Download Resume',
    whenDisabled: 'disabled' as 'disabled' | 'hidden',
  },

  /**
   * Optional GitHub live stats refresh.
   * Default is `false` on initial page load so the site renders instantaneously
   * with zero GitHub API calls or rate-limit risk.
   */
  github: {
    accounts: ['DEVizzi', 'iizzii'] as const,
    autoRefreshOnLoad: false,
    snapshotDate: '2026-12-27',
  },

  /**
   * Verified public social & channel links.
   */
  links: {
    githubDevizzi: 'https://github.com/DEVizzi',
    githubIizzii: 'https://github.com/iizzii',
    linkedin: 'https://www.linkedin.com/in/izaz-haque/',
    medium: 'https://medium.com/@izaz.haque246',
    youtubeFiblets: 'https://www.youtube.com/@Fiblets',
    youtubeKisse: 'https://www.youtube.com/@FibletsKisse',
    youtubeOutAlive: 'https://www.youtube.com/@Out-Alive0',
    youtubeTrapBlock: 'https://www.youtube.com/@TrapBlockHQ',
  },

  hero: {
    security: {
      eyebrow: 'ANDROID SECURITY // AI WORKFLOW ARCHITECTURE',
      headline:
        'Android Malware Reverse Engineering Lead & AI Workflow Automation Architect',
      subheadline:
        'Leading a 17-member malware reverse engineering organization protecting the Android/Play ecosystem, architecting 9+ autonomous AI analysis & telemetry pipelines, and directing 500+ enterprise mobile & OEM firmware assessments.',
    },
    creative: {
      eyebrow: 'CREATIVE LAB // 3D SHORTS, PIPELINES & GAMES',
      headline:
        'Security Leader by Day. Procedural 3D Filmmaker, Toolmaker & Game Builder by Night.',
      subheadline:
        'Building zero-cost procedural 3D storytelling factories in Blender (EEVEE), Three.js, and Remotion — powering 12 YouTube channels with local Kokoro TTS, Whisper kinetic captions, physics arenas, and indie games.',
    },
    all: {
      eyebrow: 'DUAL-MODE ENGINEER // SECURITY LEADERSHIP + CREATIVE LAB',
      headline:
        'Android Security & AI Automation Lead — and Procedural 3D Creative Engineer',
      subheadline:
        'Unifying 14+ years of mobile binary reversing, firmware research, and autonomous AI threat pipelines with 12 creative YouTube Shorts channels, Blender/Remotion render factories, and indie game builds.',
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
    detail: 'Framework-aligned reverse engineering pods protecting Android & Play',
    tag: 'ORG SCALE',
  },
  {
    value: '500+ Apps',
    label: 'Enterprise & OEM Assessments',
    detail: 'Android, iOS, JNI/NDK native binaries & custom OEM firmware audits',
    tag: 'ASSESSMENTS',
  },
  {
    value: '9+ Pipelines',
    label: 'AI Threat & Telemetry Systems',
    detail: 'Autonomous deconvolution, rule-synthesis & governance telemetry shipped',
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
      'Leading a 17-member Android reverse engineering and malware analysis organization while architecting 9 autonomous AI analysis, rule-synthesis, and governance pipelines.',
    highlights: [
      'Leads a 17-member reverse engineering & malware analysis organization protecting the Android/Play ecosystem against severe PHA families (Spyware, Banking Trojans, Toll Fraud, Botnets).',
      'Architected 9 automated malware deconvolution, rule-synthesis, and operational telemetry pipelines eliminating manual triage bottlenecks and accelerating ecosystem-scale mitigation.',
      'Built specialized reverse-engineering workflows for obfuscated Unity (IL2CPP/Mono), Flutter, Cocos, and Native C++/NDK binaries, plus automated illicit Real-Money Gambling (RMG) APK/WebView threat filtering.',
      'Spearheaded LLM-augmented reverse engineering agents, centralized APK/domain threat clustering, closed-loop triage efficacy auditing, and governance telemetry reclaiming 10+ engineering hours weekly.',
      'Restructured analysis into framework-aligned pods and founded an internal technical teardown forum (G! Idea) to scale cluster post-mortems and reusable automation scripts.',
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
      'Directed global mobile offensive security operations across 500+ mobile & embedded assessments, OEM firmware research, and AI-driven threat intelligence tooling.',
    highlights: [
      'Directed global mobile offensive security operations across 8 direct and 60+ matrixed engineers over 500+ mobile and embedded assessments.',
      'Led deep-dive Android binary, JNI/NDK, and custom OEM firmware (OPPO) reverse engineering using Ghidra and IDA Pro to uncover hidden execution paths and kernel/syscall vulnerabilities.',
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
      'Combined mobile security research, automated vulnerability scanning, hardened banking payment modules, and published Android & Unity3D builds.',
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
      'C++ / Java',
      'Firmware Analysis',
      'Malware Deobfuscation',
      'Red Team Simulation',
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
      'Prompt Engineering',
      'Telemetry Analysis',
      'PHA Clustering & IOCs',
    ],
  },
  {
    id: 'leadership',
    title: 'Engineering Leadership',
    subtitle: 'Pod architecture, measurable governance & offensive security culture',
    skills: [
      'Org Scaling (17+)',
      'OKRs/KPIs',
      'Threat Strategy',
      'CTFs & Mentorship',
      'Risk Prioritization',
      'Cross-Functional Defense',
      'Operational Excellence',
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

export const educationList: EducationItem[] = [
  {
    degree: 'B.E. in Computer Science',
    institution: 'New Horizon College of Engineering',
    period: '2008 – 2012',
    honors: 'First Class with Distinction',
  },
  {
    degree: '12th Standard (PCM)',
    institution: 'K.V. DRDO',
    period: '2007 – 2008',
    honors: '87.6% Aggregate',
  },
];

/**
 * ============================================================================
 * CREATIVE LAB: LIVE YOUTUBE SHORTS SHOWCASE (LITE EMBEDS)
 * Verified live YouTube Short IDs across flagship channels.
 * Lite embeds render static thumbnails first and mount iframes ONLY on click.
 * ============================================================================
 */
export const shortsChannels: Record<ShortsChannelId, ShortsChannel> = {
  fiblets: {
    id: 'fiblets',
    name: 'Fiblets',
    language: 'English',
    tagline:
      'Bite-sized procedural 3D historical curiosities & everyday design mysteries rendered in crisp 9:16 vertical Shorts.',
    channelUrl: siteConfig.links.youtubeFiblets,
    handle: '@Fiblets',
    accentLabel: 'EN // 9:16 3D SHORTS',
    shorts: [
      {
        id: 'fiblets-01',
        title: "The 1904 Olympic Marathon 'Winner' Who Rode a Car to the Finish",
        hook: 'Wild Olympic history retold via automated 3D miniature storytelling',
        eraTag: 'HISTORY // 1904',
        youtubeId: 'QvxTXnC2_RA',
      },
      {
        id: 'fiblets-02',
        title: 'Why Escalators Have Brushes Along Your Shoes',
        hook: 'Hidden everyday engineering explained with kinetic captions',
        eraTag: 'DESIGN // WHY',
        youtubeId: 'S8B5APhV2VQ',
      },
      {
        id: 'fiblets-03',
        title: 'Why Every Coin Has Tiny Grooves on the Edge',
        hook: 'Anti-counterfeiting history animated in stylized 3D',
        eraTag: 'HISTORY // COINS',
        youtubeId: 'vONhgb570bQ',
      },
      {
        id: 'fiblets-04',
        title: 'Why Skyscrapers Ban Normal Front Doors',
        hook: 'Stack-effect physics & revolving door architecture in 45s',
        eraTag: 'ENGINEERING',
        youtubeId: '9Dr5g5slQGA',
      },
    ],
  },
  kisse: {
    id: 'kisse',
    name: 'Fiblets Kisse',
    language: 'Hindi',
    tagline:
      'Procedural 3D historical stories, jaw-dropping true events, and untold mysteries narrated in high-retention Hindi Shorts.',
    channelUrl: siteConfig.links.youtubeKisse,
    handle: '@FibletsKisse',
    accentLabel: 'HI // 9:16 3D SHORTS',
    shorts: [
      {
        id: 'kisse-01',
        title: 'Soda Points से असली Fighter Jet खरीदने वाला Student!',
        hook: 'Hindi procedural 3D storytelling + word-timed kinetic captions',
        eraTag: 'KISSA // 3D',
        youtubeId: 'RRRWKMk6XkE',
      },
      {
        id: 'kisse-02',
        title: 'अपनी ही Lift की Rassi कटवा दी — फिर जो हुआ!',
        hook: 'Elisha Otis safety-elevator demo brought to life in 3D',
        eraTag: 'ITIHAAS // 3D',
        youtubeId: 'TSdtfdJfE4w',
      },
      {
        id: 'kisse-03',
        title: 'Free में Air India से खुद को Parcel कर लिया!',
        hook: 'Unbelievable true aviation story narrated in crisp Hindi',
        eraTag: 'TRUE STORY',
        youtubeId: 'jOfv28lzBSs',
      },
      {
        id: 'kisse-04',
        title: 'Factory की छत पर बसा दिया पूरा Nakli Shehar!',
        hook: 'WWII rooftop camouflage neighborhood animated in Blender',
        eraTag: 'MYSTERY // WWII',
        youtubeId: '1SeTXoITSy8',
      },
    ],
  },
  'out-alive': {
    id: 'out-alive',
    name: 'Out Alive',
    language: '3D Survival',
    tagline:
      'Stylized Blender (EEVEE) miniature dioramas chronicling extraordinary rescues & survival stories, voiced locally with Kokoro TTS.',
    channelUrl: siteConfig.links.youtubeOutAlive,
    handle: '@Out-Alive0',
    accentLabel: 'BLENDER // EEVEE',
    shorts: [
      {
        id: 'out-alive-01',
        title: 'The Fake Neighborhood Built on a Secret WWII Bomber Factory',
        hook: 'Miniature Blender diorama with automated camera & lighting rig',
        eraTag: 'WWII // DIORAMA',
        youtubeId: 'GBONn4K6FkA',
      },
      {
        id: 'out-alive-02',
        title: 'Beaconsfield Mine Collapse: Two-Week Underground Rescue',
        hook: 'Subterranean survival story rendered via OUT-ALIVE pipeline',
        eraTag: 'SURVIVAL',
        youtubeId: 'mhAdMVWFVXs',
      },
      {
        id: 'out-alive-03',
        title: 'The 58 Hour Rescue of Baby Jessica',
        hook: 'Hour-by-hour rescue reconstruction in 3D vertical framing',
        eraTag: 'TRUE RESCUE',
        youtubeId: 'Eo_PJyoWqeM',
      },
      {
        id: 'out-alive-04',
        title: 'How 33 Miners Survived 700 Meters Underground',
        hook: 'San José mine rescue — Kokoro TTS + Whisper kinetic typography',
        eraTag: 'MIRACLE // 3D',
        youtubeId: 'gNHghEjCnOk',
      },
    ],
  },
  trapblock: {
    id: 'trapblock',
    name: 'TrapBlock',
    language: 'Cyber 3D',
    tagline:
      'Where cybersecurity meets 3D storytelling — real scams, crypto heists, and zero-day alerts exposed in 45-second blocky 3D micro-movies.',
    channelUrl: siteConfig.links.youtubeTrapBlock,
    handle: '@TrapBlockHQ',
    accentLabel: 'CYBER // 3D SHORTS',
    shorts: [
      {
        id: 'trapblock-01',
        title: 'North Korean Fake Job Ad Scam Stole Millions in Crypto',
        hook: 'Low-poly 3D security briefing rendered 100% on GitHub Actions',
        eraTag: 'THREAT INTEL',
        youtubeId: 'd6ZLJw0IzRs',
      },
      {
        id: 'trapblock-02',
        title: 'Busted $7B Crypto Exchange Rebrands to Dodge Sanctions',
        hook: 'Cybercrime breakdown in fast-cut blocky 3D animation',
        eraTag: 'CRYPTO CRIME',
        youtubeId: 'T6VfYVTa7IM',
      },
      {
        id: 'trapblock-03',
        title: 'Apple Backup Bug Lets Hackers Take Over Your iPhone',
        hook: 'Mobile security vulnerability explained for everyday users',
        eraTag: 'MOBILE SEC',
        youtubeId: 'hcpaM6WaD1Q',
      },
      {
        id: 'trapblock-04',
        title: '27.6M Insurance Records Leaked in Massive Vendor Breach',
        hook: 'Supply-chain data breach exposed in 45 seconds',
        eraTag: 'DATA BREACH',
        youtubeId: 'cjIHS_UlApg',
      },
    ],
  },
};

/**
 * Complete Creator Network across Izaz's automated & indie YouTube channels.
 */
export const creatorChannelsNetwork: CreatorChannelSummary[] = [
  {
    id: 'fiblets',
    name: 'Fiblets',
    handle: '@Fiblets',
    url: 'https://www.youtube.com/@Fiblets',
    niche: '3D historical curiosities & hidden design mysteries (EN)',
    category: '3D Shorts',
    repoSlug: 'iizzii/fiblets',
    repoUrl: 'https://github.com/iizzii/fiblets',
  },
  {
    id: 'fiblets-kisse',
    name: 'Fiblets Kisse',
    handle: '@FibletsKisse',
    url: 'https://www.youtube.com/@FibletsKisse',
    niche: 'Procedural 3D historical stories & untold mysteries (Hindi)',
    category: '3D Shorts',
    repoSlug: 'iizzii/fiblets',
    repoUrl: 'https://github.com/iizzii/fiblets',
  },
  {
    id: 'out-alive',
    name: 'Out Alive',
    handle: '@Out-Alive0',
    url: 'https://www.youtube.com/@Out-Alive0',
    niche: 'Blender EEVEE miniature dioramas of survival & rescues',
    category: '3D Shorts',
    repoSlug: 'iizzii/OUT-ALIVE',
    repoUrl: 'https://github.com/iizzii/OUT-ALIVE',
  },
  {
    id: 'trapblock',
    name: 'TrapBlock',
    handle: '@TrapBlockHQ',
    url: 'https://www.youtube.com/@TrapBlockHQ',
    niche: 'Real scams, hacks & cyber alerts in 45s blocky 3D micro-movies',
    category: 'Security',
    repoSlug: 'iizzii/TrapBlockHQ',
    repoUrl: 'https://github.com/iizzii/TrapBlockHQ',
  },
  {
    id: 'call-it-arena',
    name: 'Call It Arena',
    handle: '@CallItArena',
    url: 'https://www.youtube.com/@CallItArena',
    niche: 'Interactive marble physics duels & guessing battles',
    category: 'Interactive Arena',
    repoSlug: 'DEVizzi/call-it-arena',
    repoUrl: 'https://github.com/DEVizzi/call-it-arena',
  },
  {
    id: 'comment-civilisation',
    name: 'Comment Civilisation',
    handle: '@CommentCiv',
    url: 'https://www.youtube.com/@CommentCiv',
    niche: 'Audience comments build & battle serialized empires daily',
    category: 'Interactive Arena',
    repoSlug: 'DEVizzi/comment-civilization',
    repoUrl: 'https://github.com/DEVizzi/comment-civilization',
  },
  {
    id: 'toontooncastle',
    name: 'ToonToonCastle',
    handle: '@ToonToonCastle',
    url: 'https://www.youtube.com/@ToonToonCastle',
    niche: 'Animated bouncy physics arenas & cartoon marble finals',
    category: 'Interactive Arena',
    repoSlug: 'DEVizzi/toontooncastle',
    repoUrl: 'https://github.com/DEVizzi/toontooncastle',
  },
  {
    id: 'poeminpixels',
    name: 'poeminpixels',
    handle: '@poeminpixels',
    url: 'https://www.youtube.com/@poeminpixels',
    niche: 'Atmospheric micro-poetry & cinematic nocturnal visuals',
    category: 'Visual Stories',
  },
  {
    id: 'hackerzoid',
    name: 'Hackerzoid',
    handle: '@hackerzoid7800',
    url: 'https://www.youtube.com/@hackerzoid7800',
    niche: 'Tech, hacking concepts & offensive security experiments',
    category: 'Security',
  },
  {
    id: 'kikosreel',
    name: "Kiko's Reel",
    handle: '@kikosreel',
    url: 'https://www.youtube.com/@kikosreel',
    niche: 'Classic animation highlights, edits & bite-sized visual reels',
    category: 'Visual Stories',
  },
  {
    id: 'talesinpix',
    name: 'TalesInPix',
    handle: '@TalesInPix',
    url: 'https://www.youtube.com/@TalesInPix',
    niche: 'Animated indie short-film recaps & stylized visual tales',
    category: 'Visual Stories',
  },
  {
    id: 'geoserene',
    name: 'Geo Serene',
    handle: '@GeoSerene',
    url: 'https://www.youtube.com/@GeoSerene',
    niche: 'Wildlife mysteries, nature facts & serene visual explainers',
    category: 'Visual Stories',
    repoSlug: 'DEVizzi/GoeSerene',
    repoUrl: 'https://github.com/DEVizzi/GoeSerene',
  },
];

export const pipelineSpotlight = {
  name: 'OUT-ALIVE',
  owner: 'iizzii' as const,
  repoUrl: 'https://github.com/iizzii/OUT-ALIVE',
  companionRepoUrl: 'https://github.com/iizzii/fiblets',
  channelUrl: siteConfig.links.youtubeOutAlive,
  eyebrow: 'ENGINEERING BEHIND THE REELS // ZERO-COST 3D FACTORY',
  headline: 'Procedural 3D Storytelling & Autonomous Shorts Pipeline',
  description:
    'Built to take a verified historical or survival story from structured script to a fully lit, narrated, and captioned 9:16 vertical 3D Short — running locally and on free CI with zero recurring SaaS render bills.',
  stages: [
    { step: '01', title: 'Story & Scene Graph', detail: 'Structured beat JSON & automated camera cues' },
    { step: '02', title: 'Blender / Three.js / Remotion', detail: 'Procedural miniature 3D dioramas (EEVEE) & motion graphics' },
    { step: '03', title: 'Local Kokoro TTS', detail: 'Zero-cost expressive neural voice synthesis (EN & HI)' },
    { step: '04', title: 'Whisper Kinetic Captions', detail: 'Word-level forced alignment & rhythmic typography' },
  ],
  stack: ['Blender (EEVEE)', 'Three.js', 'Remotion', 'Kokoro TTS', 'Whisper', 'Python', 'TypeScript', 'FFmpeg'],
};

/**
 * ============================================================================
 * CURATED PUBLIC REPOSITORIES (DEVizzi + iizzii) & INDIE HIGHLIGHTS
 * Snapshot inspected from GitHub Public API on 2026-12-27.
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
      'Procedural 3D vertical Shorts studio for survival & true stories — stylized miniature dioramas built in Blender (EEVEE), voiced locally with Kokoro TTS + Whisper kinetic captions, powering @Out-Alive0.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['blender', '3d-pipeline', 'kokoro-tts', 'whisper', 'shorts'],
    repoUrl: 'https://github.com/iizzii/OUT-ALIVE',
    channelUrl: 'https://www.youtube.com/@Out-Alive0',
    channelHandle: '@Out-Alive0',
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
      'TypeScript + Remotion automated short-form video studio with Cloudflare integrations and local batch orchestration powering @Fiblets (EN) and @FibletsKisse (HI).',
    primaryLanguage: 'TypeScript',
    stars: 0,
    topics: ['remotion', 'typescript', 'video-automation', 'shorts'],
    repoUrl: 'https://github.com/iizzii/fiblets',
    channelUrl: 'https://www.youtube.com/@Fiblets',
    channelHandle: '@Fiblets',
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
      'Zero-cost GitHub Actions pipeline transforming verified scam, phishing, AI voice-cloning, and cyber-hack alerts into fast-cut, low-poly blocky 3D micro-movies for @TrapBlockHQ.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['cybersecurity-awareness', 'low-poly-3d', 'github-actions', 'shorts'],
    repoUrl: 'https://github.com/iizzii/TrapBlockHQ',
    channelUrl: 'https://www.youtube.com/@TrapBlockHQ',
    channelHandle: '@TrapBlockHQ',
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
      '100% automated zero-cost daily 9:16 vertical video pipeline turning audience comment wars into serialized procedural empires for @CommentCiv.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['procedural-video', 'zero-cost', 'automation', 'reels'],
    repoUrl: 'https://github.com/DEVizzi/comment-civilization',
    channelUrl: 'https://www.youtube.com/@CommentCiv',
    channelHandle: '@CommentCiv',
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
      'Automated stylized animation & bouncy marble arena storytelling pipeline powering @ToonToonCastle.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['animation', 'storytelling', 'python', 'shorts'],
    repoUrl: 'https://github.com/DEVizzi/toontooncastle',
    channelUrl: 'https://www.youtube.com/@ToonToonCastle',
    channelHandle: '@ToonToonCastle',
    featured: false,
    source: 'github',
    updatedAt: '2026-11-29',
  },
  {
    id: 'devizzi-goeserene',
    name: 'GoeSerene',
    owner: 'DEVizzi',
    category: '3d-pipelines',
    description:
      'Automated wildlife & nature explainer vertical video generator powering the @GeoSerene YouTube Shorts channel.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['wildlife', 'automation', 'video-pipeline', 'shorts'],
    repoUrl: 'https://github.com/DEVizzi/GoeSerene',
    channelUrl: 'https://www.youtube.com/@GeoSerene',
    channelHandle: '@GeoSerene',
    featured: false,
    source: 'github',
    updatedAt: '2026-11-09',
  },

  // --- GAMES & INDIE BUILDS ---
  {
    id: 'devizzi-call-it-arena',
    name: 'call-it-arena',
    owner: 'DEVizzi',
    category: 'games-indie',
    description:
      'Automated interactive guessing & marble physics simulation engine generating 1080×1920 30fps duels and "call it before the reveal" arenas for @CallItArena.',
    primaryLanguage: 'Python',
    stars: 0,
    topics: ['physics-sim', 'interactive', 'procedural-games', 'automation'],
    repoUrl: 'https://github.com/DEVizzi/call-it-arena',
    channelUrl: 'https://www.youtube.com/@CallItArena',
    channelHandle: '@CallItArena',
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
      'Automated short happy quotes visual & audio reel maker combining FFmpeg typography, ambient music tracks, voiceover hooks, and cross-platform publishing.',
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
    // Add liveUrl + isPlayable: true when hosting a WebGL/itch.io build to enable the full-screen "Play Now" modal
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
