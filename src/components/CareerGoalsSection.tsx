import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function CareerGoalsSection() {
  const { careerGoals } = portfolioData;

  return (
    <section
      id="goals"
      className="mx-auto max-w-6xl border-t border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
              06 // Career Goals
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {careerGoals.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 sm:text-base">
            {careerGoals.subtitle}
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#111622] to-[#0D1320] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-400">
              <Compass className="h-5 w-5" />
            </div>
            <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
              {careerGoals.statement}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {careerGoals.goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="rounded-2xl border border-zinc-800/90 bg-[#111622] p-5 hover:border-sky-400/40 transition-colors"
            >
              <span className="font-mono text-xs text-sky-400">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-base font-bold text-white">
                {goal.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {goal.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
