import { motion } from 'framer-motion';
import { Clock, ExternalLink, FolderKanban, Github, Hammer, Layers } from 'lucide-react';
import { portfolioData, type ProjectStatus } from '../data/portfolioData';

const statusBadgeStyles: Record<ProjectStatus, string> = {
  'In Progress': 'border-sky-400/35 bg-sky-400/10 text-sky-300',
  'Coming Soon': 'border-zinc-700 bg-zinc-800/80 text-zinc-300',
};

export function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
              03 // Projects
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {projects.title}
            </h2>
          </div>
          <p className="max-w-lg text-sm text-zinc-400 sm:text-base">
            {projects.subtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.items.map((project, index) => {
            const hasRepo = project.githubUrl.trim().length > 0;
            const StatusIcon = project.status === 'In Progress' ? Hammer : Clock;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex flex-col rounded-2xl border border-zinc-800/90 bg-[#111622] overflow-hidden hover:-translate-y-1 hover:border-sky-400/40 transition-all duration-200"
              >
                {/* Preview Area */}
                <div className="border-b border-zinc-800/80 bg-[#0B0E16] p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-wider text-sky-400">
                      {project.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusBadgeStyles[project.status]}`}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {project.status}
                    </span>
                  </div>

                  <div className="flex min-h-[124px] flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-[#090B10]/80 px-4 py-5 text-center">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-[#111622] text-zinc-400 group-hover:text-sky-400 transition-colors">
                      <Layers className="h-5 w-5" />
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      Project Preview Area
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-zinc-500">
                      {project.previewNote}
                    </p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-2.5">
                    <FolderKanban className="mt-1 h-5 w-5 shrink-0 text-sky-400" />
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {/* Tools */}
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-zinc-800 bg-[#090B10] px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Repository Slot */}
                  <div className="mt-5">
                    {hasRepo ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/10 px-4 py-2.5 text-sm font-semibold text-sky-300 hover:bg-sky-400 hover:text-[#090B10] transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>View GitHub Repository</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-[#090B10]/80 px-4 py-2.5 text-xs font-mono text-zinc-500">
                        <Github className="h-4 w-4 text-zinc-500" />
                        <span>GitHub Repository Slot — Coming Soon</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
