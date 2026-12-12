import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; {year}{' '}
          <span className="font-semibold text-zinc-300">
            {portfolioData.personal.name}
          </span>
          . {portfolioData.personal.major}.
        </p>
        <p className="font-mono">
          {portfolioData.personal.currentLocation} • Built with React, Vite &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
