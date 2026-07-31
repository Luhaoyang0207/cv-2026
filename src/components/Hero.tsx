import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import portraitUrl from '../assets/haoyang-lu-portrait.png';
import type { PortfolioContent } from '../types/portfolio';
import { ScrambleText } from './ScrambleText';

export interface HeroProps {
  content: PortfolioContent['hero'];
  resumeUrl: string;
  reducedMotion: boolean;
}

const rotatingWords = ['PURPOSE', 'IMPACT', 'INTENT'];

export function Hero({ content, resumeUrl, reducedMotion }: HeroProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const biographyCharacters = useMemo(() => [...content.biography], [content.biography]);

  return (
    <section className="hero-section relative isolate flex min-h-[calc(100svh-73px)] overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-portrait-layer absolute inset-y-0 right-0 z-10 w-full md:w-[58%]">
        {portraitFailed ? (
          <div className="hero-portrait-fallback absolute inset-0 flex items-center justify-center" role="img" aria-label={`${content.name}, ${content.role}`}>
            HL
          </div>
        ) : (
          <img
            className={reducedMotion ? 'hero-portrait' : 'hero-portrait hero-portrait-motion'}
            src={portraitUrl}
            alt={`${content.name}, ${content.role}`}
            onError={() => setPortraitFailed(true)}
          />
        )}
      </div>

      <div className="hero-content-layer pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl items-center px-6 py-20 sm:px-10 lg:px-14">
        <div className="hero-content pointer-events-auto max-w-5xl">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-acid sm:text-sm">{content.eyebrow}</p>
          <h1 id="hero-title" className="sr-only">{content.name}</h1>
          <h2 className="hero-headline" aria-label={content.role}>
            <span className="hero-outline">CODE WITH</span>
            <span className="hero-keyword">
              <ScrambleText words={rotatingWords} interval={4000} reducedMotion={reducedMotion} />
            </span>
          </h2>

          {reducedMotion ? (
            <p className="hero-biography">{content.biography}</p>
          ) : (
            <motion.p className="hero-biography" aria-label={content.biography}>
              {biographyCharacters.map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: [0, 1, 1], y: [8, 0, 0] }}
                  transition={{ duration: 0.6, delay: index * 0.022, repeat: Infinity, repeatDelay: 6.4 }}
                >
                  {character}
                </motion.span>
              ))}
            </motion.p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a className="hero-primary-action" href={resumeUrl}>
              {content.resume} <ArrowDown aria-hidden="true" size={18} />
            </a>
            <a className="hero-secondary-action" href="#projects">
              {content.projects} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-white/60">
            <MapPin aria-hidden="true" size={15} />
            {content.location}
          </p>
        </div>
      </div>

      <div className={reducedMotion ? 'hero-marquee pointer-events-none' : 'hero-marquee hero-marquee-motion pointer-events-none'} aria-hidden="true">
        <div>HAOYANG LU // FULLSTACK DEVELOPER // OSLO // &nbsp; HAOYANG LU // FULLSTACK DEVELOPER // OSLO //</div>
      </div>
    </section>
  );
}
