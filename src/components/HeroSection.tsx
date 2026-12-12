import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';
import { SocialLinks } from './SocialLinks';

export function HeroSection() {
  const { hero, personal } = portfolioData;

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 sm:pt-36 sm:pb-24 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111622] px-3.5 py-1.5 text-xs font-medium text-sky-400">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            <span>{hero.badge}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              {hero.headline}
            </h1>
            <p className="text-lg font-semibold text-sky-400 sm:text-xl">
              {hero.subtitle}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {hero.intro}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-[#090B10] shadow-lg shadow-sky-400/15 hover:bg-sky-300 transition-colors sm:text-base"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111622] px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-sky-400/50 hover:text-sky-400 transition-colors sm:text-base"
            >
              <Mail className="h-4 w-4" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>

          {/* Social Slots & Quick Context */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <SocialLinks />
            <span className="text-xs font-mono text-zinc-500">
              {personal.university}
            </span>
          </div>
        </motion.div>

        {/* Right Side: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <ProfilePhoto variant="hero" />
        </motion.div>
      </div>
    </section>
  );
}
