import { Award, Cpu, Globe2, GraduationCap, ShieldAlert, Users } from 'lucide-react';
import {
  certifications,
  educationList,
  siteConfig,
  skillGroups,
} from '../data/portfolioData';

const GROUP_ICONS = [ShieldAlert, Cpu, Users];

export function TechnicalArsenalSection() {
  return (
    <section
      id="arsenal"
      className="border-t border-slate-800/70 bg-[#080B13]/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium tracking-widest uppercase accent-text">
            02 // TECHNICAL ARSENAL &amp; CREDENTIALS
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Capabilities, Certifications &amp; Education
          </h2>
        </div>

        {/* Grouped Skill Pills */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <div
                key={group.id}
                className="surface-card surface-card-interactive flex flex-col rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#07090F] accent-text">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-100">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-800/90 bg-[#07090F]/90 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications, Education & Languages Bento */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Certifications */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-center gap-2.5">
              <Award className="h-4 w-4 accent-text" />
              <h3 className="font-display text-base font-bold text-slate-100">
                AI &amp; LLM Security Certifications
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.code}
                  className="rounded-xl border border-slate-800/80 bg-[#07090F]/80 p-4 transition-colors hover:border-[var(--accent-border)]"
                >
                  <span className="accent-badge inline-block rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold">
                    {cert.code}
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold text-slate-100">
                    {cert.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 accent-secondary-text" />
                <h3 className="font-display text-base font-bold text-slate-100">
                  Education &amp; Languages
                </h3>
              </div>

              <div className="space-y-3">
                {educationList.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={`rounded-xl border border-slate-800/80 bg-[#07090F]/75 p-3.5 ${
                      idx === 0 ? 'border-l-2 border-l-[var(--accent-primary)]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-sm font-bold text-slate-50">
                        {edu.degree}
                      </p>
                      <span className="font-mono text-[11px] text-slate-400">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-slate-300">{edu.institution}</p>
                      <span className="accent-badge rounded px-2 py-0.5 font-mono text-[10px] font-medium">
                        {edu.honors}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-3.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Globe2 className="h-3.5 w-3.5 accent-text" />
                LANGUAGES:
              </span>
              {siteConfig.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-md border border-slate-800 bg-[#07090F] px-2.5 py-0.5 font-mono text-xs text-slate-200"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
