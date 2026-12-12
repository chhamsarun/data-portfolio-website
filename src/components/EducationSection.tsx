import { motion } from 'framer-motion';
import { Award, BookOpen, Building2, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function EducationSection() {
  const { education } = portfolioData;

  const blockIcons = {
    coursework: BookOpen,
    achievements: GraduationCap,
    certificates: Award,
  };

  return (
    <section
      id="education"
      className="mx-auto max-w-6xl border-t border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
            04 // Education
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {education.title}
          </h2>
        </div>

        {/* Main University Card */}
        <div className="rounded-2xl border border-zinc-800/90 bg-[#111622] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-400">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {education.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-400">
                  {education.faculty} • Major: {education.major}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-400">
                  <MapPin className="h-4 w-4 text-zinc-500" />
                  <span>{education.location}</span>
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-medium text-sky-300">
              {education.status}
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {education.summary}
          </p>

          {/* Editable Academic Blocks */}
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {education.blocks.map((block) => {
              const Icon =
                blockIcons[block.id as keyof typeof blockIcons] ?? BookOpen;
              const hasItems = block.items.length > 0;

              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-zinc-800/80 bg-[#090B10]/70 p-5"
                >
                  <div className="mb-3 flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-sky-400" />
                    <h4 className="text-sm font-bold text-white">
                      {block.title}
                    </h4>
                  </div>

                  {hasItems ? (
                    <ul className="space-y-2">
                      {block.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-zinc-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-lg border border-dashed border-zinc-800 px-3 py-3 text-xs leading-relaxed text-zinc-500">
                      {block.emptyNote}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
