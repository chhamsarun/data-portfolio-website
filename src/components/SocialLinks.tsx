import { Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface SocialLinksProps {
  showLabels?: boolean;
}

export function SocialLinks({ showLabels = false }: SocialLinksProps) {
  const { github, linkedin } = portfolioData.personal.socials;

  const items = [
    {
      name: 'GitHub',
      url: github.trim(),
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: linkedin.trim(),
      icon: Linkedin,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map(({ name, url, icon: Icon }) => {
        if (url) {
          return (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} profile`}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111622] px-3.5 py-2.5 text-sm font-medium text-zinc-300 hover:border-sky-400/50 hover:text-sky-400 transition-colors"
            >
              <Icon className="h-4 w-4" />
              {showLabels && <span>{name}</span>}
            </a>
          );
        }

        return (
          <span
            key={name}
            title={`${name} URL not added yet — update src/data/portfolioData.ts when ready`}
            aria-label={`${name} (Coming soon)`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800/80 bg-[#111622]/70 px-3.5 py-2.5 text-sm text-zinc-500 cursor-default select-none"
          >
            <Icon className="h-4 w-4 text-zinc-500" />
            {showLabels ? (
              <span>{name} — Coming Soon</span>
            ) : (
              <span className="font-mono text-[11px] text-zinc-500">Soon</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
