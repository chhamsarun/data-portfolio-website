import { motion } from 'framer-motion';
import { Globe2, GraduationCap, MapPin, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';

export function AboutSection() {
  const { about, personal } = portfolioData;

  const facts = [
    { icon: Globe2, label: 'Nationality', value: personal.nationality },
    { icon: MapPin, label: 'Current Location', value: personal.currentLocation },
    { icon: GraduationCap, label: 'Major', value: personal.major },
    { icon: Target, label: 'Career Goal', value: personal.careerGoal },
  ];

  return (
    <section
      id="about"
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
            01 // About
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {about.title}
          </h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Photo Column */}
          <div className="lg:col-span-5">
            <ProfilePhoto variant="about" />
          </div>

          {/* Story Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111622] p-6 sm:p-8">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-zinc-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap gap-2 pt-2">
                {about.values.map((value) => (
                  <span
                    key={value}
                    className="rounded-lg border border-zinc-800 bg-[#090B10] px-3 py-1 font-mono text-xs text-sky-400"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-[#111622]/75 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-zinc-100">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
