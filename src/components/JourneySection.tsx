import { motion } from 'framer-motion';
import { portfolioData, type JourneyStage } from '../data/portfolioData';

const stageBadgeStyle: Record<JourneyStage['status'], string> = {
  'Completed Basics': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  'Currently Practicing': 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  'Next Step': 'border-zinc-700 bg-zinc-800/80 text-zinc-300',
};

export function JourneySection() {
  const { journey } = portfolioData;

  return (
    <section
      id="journey"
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
              05 // Learning Roadmap
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {journey.title}
            </h2>
          </div>
          <p className="max-w-lg text-sm text-zinc-400 sm:text-base">
            {journey.subtitle}
          </p>
        </div>

        {/* Visual Timeline */}
        <div className="relative pl-6 sm:pl-8">
          <div
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-sky-400 via-blue-500/50 to-zinc-800 sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {journey.stages.map((item, index) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="relative rounded-2xl border border-zinc-800/90 bg-[#111622] p-5 sm:p-6 hover:border-sky-400/40 transition-colors"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sky-400 bg-[#090B10] sm:-left-[26px]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                      {item.stage}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-xs font-mono text-zinc-400">
                      {item.focus}
                    </span>
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${stageBadgeStyle[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
