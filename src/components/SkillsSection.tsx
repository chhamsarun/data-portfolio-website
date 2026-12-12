import { motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Code2,
  Database,
  FileSpreadsheet,
  LineChart,
  PieChart,
  Sigma,
  Sparkles,
  TableProperties,
} from 'lucide-react';
import { portfolioData, type SkillItem, type SkillLevel } from '../data/portfolioData';

const iconMap: Record<SkillItem['iconName'], typeof FileSpreadsheet> = {
  FileSpreadsheet,
  Database,
  Code2,
  TableProperties,
  LineChart,
  BarChart3,
  Sparkles,
  PieChart,
  Sigma,
  Briefcase,
};

const levelStyleMap: Record<SkillLevel, string> = {
  Developing: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  'Currently Learning': 'border-blue-400/30 bg-blue-400/10 text-blue-300',
  Beginner: 'border-zinc-700 bg-zinc-800/80 text-zinc-300',
};

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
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
              02 // Skills
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {skills.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 sm:text-base">
            {skills.subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.items.map((skill, index) => {
            const Icon = iconMap[skill.iconName];
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111622] p-5 hover:-translate-y-1 hover:border-sky-400/40 transition-all duration-200"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${levelStyleMap[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {skill.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-zinc-800/80 pt-3 font-mono text-[11px] text-zinc-500">
                  {skill.category}
                </p>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
