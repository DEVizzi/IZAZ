import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clapperboard,
  Cpu,
  ExternalLink,
  Film,
  Github,
  Play,
  Sparkles,
  Youtube,
} from 'lucide-react';
import {
  pipelineSpotlight,
  shortsChannels,
  type ShortsChannelId,
  type ShortVideoSlot,
} from '../data/portfolioData';

function isLiveYouTubeId(id: string | null): id is string {
  return Boolean(id && id.trim().length >= 8 && !id.startsWith('TODO'));
}

interface LiteShortCardProps {
  slot: ShortVideoSlot;
  channelUrl: string;
  channelName: string;
  index: number;
}

/**
 * Performance-first Lite YouTube Embed in a 9:16 vertical phone frame.
 * Renders zero iframes on initial load; mounts youtube-nocookie iframe ONLY on click.
 */
function LiteShortCard({ slot, channelUrl, channelName, index }: LiteShortCardProps) {
  const [activated, setActivated] = useState(false);
  const hasRealVideo = isLiveYouTubeId(slot.youtubeId);

  const gradients = [
    'from-amber-500/20 via-[#0E131F] to-violet-600/25',
    'from-violet-500/25 via-[#0E131F] to-amber-500/20',
    'from-orange-500/20 via-[#0E131F] to-fuchsia-600/20',
    'from-amber-400/20 via-[#0E131F] to-indigo-600/25',
  ];

  return (
    <div className="group flex w-[228px] shrink-0 snap-start flex-col sm:w-auto">
      {/* 9:16 Phone-Framed Container */}
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[26px] border border-slate-700/70 bg-[#0B0F1A] p-1.5 shadow-xl transition-all duration-200 group-hover:border-amber-400/50">
        {/* Top Phone Notch Pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-3 z-20 h-1.5 w-12 -translate-x-1/2 rounded-full bg-slate-900/90 ring-1 ring-slate-700/60"
        />

        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#07090F]">
          {activated && hasRealVideo ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${slot.youtubeId}?autoplay=1&rel=0&playsinline=1`}
              title={slot.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : activated && !hasRealVideo ? (
            <div className="flex h-full flex-col items-center justify-between bg-[#0B101D] p-4 pt-9 text-center">
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
                LITE EMBED READY
              </span>
              <div>
                <p className="font-display text-sm font-bold text-slate-100">
                  {slot.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Paste the YouTube Short ID for <code className="text-amber-300">{slot.id}</code> in{' '}
                  <code className="text-slate-300">portfolioData.ts</code> to play inline.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2">
                <a
                  href={channelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-semibold text-[#07090F] transition-colors hover:bg-amber-300"
                >
                  <Youtube className="h-3.5 w-3.5" />
                  <span>Open {channelName}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivated(false)}
                  className="cursor-pointer rounded-xl border border-slate-800 py-1.5 font-mono text-[11px] text-slate-400 hover:text-slate-200"
                >
                  Close Preview
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setActivated(true)}
              aria-label={`Play ${slot.title}`}
              className="relative flex h-full w-full cursor-pointer flex-col justify-between text-left focus:outline-none"
            >
              {/* Static Thumbnail or Stylized Procedural Poster */}
              {hasRealVideo ? (
                <img
                  src={`https://i.ytimg.com/vi/${slot.youtubeId}/hqdefault.jpg`}
                  alt={slot.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]}`}
                >
                  <div className="bg-telemetry-grid absolute inset-0 opacity-60" />
                </div>
              )}

              {/* Dark readability scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07090F] via-[#07090F]/35 to-[#07090F]/45"
              />

              {/* Top metadata */}
              <div className="relative z-10 flex items-center justify-between px-3 pt-7">
                <span className="rounded-md border border-white/10 bg-[#07090F]/70 px-2 py-0.5 font-mono text-[9px] font-medium tracking-wider text-amber-300 backdrop-blur-sm">
                  {slot.eraTag}
                </span>
                <span className="rounded-md bg-[#07090F]/75 px-1.5 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-sm">
                  {slot.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <div className="relative z-10 flex flex-col items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/50 bg-[#07090F]/75 text-amber-300 shadow-lg backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-[#07090F]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="relative z-10 p-3.5">
                <p className="font-display text-sm font-bold leading-snug text-slate-50">
                  {slot.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-300/85">
                  {slot.hook}
                </p>
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CreativeLabSection() {
  const [activeChannel, setActiveChannel] = useState<ShortsChannelId>('fiblets');
  const channel = shortsChannels[activeChannel];

  return (
    <section
      id="creative-lab"
      className="border-t border-slate-800/70 bg-gradient-to-b from-[#090C16] to-[#07090F]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Header + Channel Toggle Pill */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-amber-400 uppercase">
              CREATIVE LAB // 3D ANIMATED SHORTS &amp; STORYTELLING
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Procedural 3D Historical Shorts
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {channel.tagline}
            </p>
          </div>

          {/* Fiblets (English) | Kisse (Hindi) Segmented Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Shorts channel selector"
              className="inline-flex rounded-full border border-slate-800 bg-[#0E131F] p-1"
            >
              {(['fiblets', 'kisse'] as const).map((channelId) => {
                const item = shortsChannels[channelId];
                const isSelected = activeChannel === channelId;
                return (
                  <button
                    key={channelId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveChannel(channelId)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected ? 'text-[#07090F]' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="shorts-channel-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-violet-500"
                      />
                    )}
                    <span className="relative z-10">
                      {item.name} ({item.language})
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href={channel.channelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#0E131F] px-3.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300"
            >
              <Youtube className="h-3.5 w-3.5 text-amber-400" />
              <span>{channel.handle}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* 9:16 Vertical Phone-Framed Lite YouTube Shelf */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChannel}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
          >
            {channel.shorts.map((slot, index) => (
              <LiteShortCard
                key={slot.id}
                slot={slot}
                channelUrl={channel.channelUrl}
                channelName={channel.name}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* OUT-ALIVE Procedural 3D Pipeline Spotlight Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#121728] via-[#0E131F] to-[#131024] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-300">
                <Clapperboard className="h-3.5 w-3.5" />
                {pipelineSpotlight.eyebrow}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-50 sm:text-[26px]">
                <span className="text-amber-400">{pipelineSpotlight.name}</span> —{' '}
                {pipelineSpotlight.headline}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                {pipelineSpotlight.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={pipelineSpotlight.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-violet-500 px-4 py-2 text-xs font-semibold text-[#07090F] transition-all hover:brightness-110"
              >
                <Github className="h-4 w-4" />
                <span>iizzii/OUT-ALIVE</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={pipelineSpotlight.companionRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#07090F]/80 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/60 hover:text-violet-200"
              >
                <Film className="h-3.5 w-3.5 text-violet-400" />
                <span>iizzii/fiblets</span>
              </a>
            </div>
          </div>

          {/* Visual 4-Stage Pipeline Flow */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pipelineSpotlight.stages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-slate-800/90 bg-[#07090F]/75 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-amber-400">
                    STAGE {stage.step}
                  </span>
                  <Cpu className="h-3.5 w-3.5 text-violet-400/80" />
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-slate-100">
                  {stage.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Stack Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-5">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
              <Sparkles className="h-3 w-3 text-amber-400" />
              PIPELINE STACK:
            </span>
            {pipelineSpotlight.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-[#07090F]/90 px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
