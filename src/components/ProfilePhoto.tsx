import { useState } from 'react';
import { Camera, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ProfilePhotoProps {
  variant?: 'hero' | 'about';
}

export function ProfilePhoto({ variant = 'hero' }: ProfilePhotoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const canRenderPhoto = __HAS_PROFILE_PHOTO__ && !imgFailed;

  const isHero = variant === 'hero';
  const frameClass = isHero
    ? 'mx-auto aspect-square w-64 sm:w-72 lg:w-80 rounded-full'
    : 'aspect-[4/5] w-full max-w-sm mx-auto rounded-2xl';

  return (
    <div className="relative">
      {/* Subtle ambient glow behind frame */}
      <div
        className={`pointer-events-none absolute -inset-2 bg-gradient-to-tr from-sky-500/20 via-cyan-400/10 to-blue-500/20 blur-2xl opacity-70 ${
          isHero ? 'rounded-full' : 'rounded-3xl'
        }`}
        aria-hidden="true"
      />

      <div
        className={`relative overflow-hidden border border-zinc-800 bg-[#111622] p-1.5 shadow-2xl shadow-black/60 ${frameClass}`}
      >
        <div
          className={`relative h-full w-full overflow-hidden border border-zinc-700/60 bg-[#0D111A] ${
            isHero ? 'rounded-full' : 'rounded-xl'
          }`}
        >
          {canRenderPhoto ? (
            <img
              src={portfolioData.personal.photoUrl}
              alt={portfolioData.personal.photoAlt}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 text-sky-400">
                <User className="h-8 w-8" />
              </div>
              <p className="text-sm font-semibold tracking-wide text-zinc-200">
                {portfolioData.personal.name}
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Camera className="h-3.5 w-3.5 text-sky-400" />
                <span>Add public/profile.png</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
