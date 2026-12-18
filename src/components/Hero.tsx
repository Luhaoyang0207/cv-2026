import { useState } from 'react';
import type { Locale, PortfolioContent } from '../types/portfolio';

interface HeroProps {
  content: PortfolioContent['hero'];
  resumeUrl: string;
  reducedMotion: boolean;
  locale: Locale;
}

function AiMarks() {
  return (
    <span className="ai-marks">
      <svg role="img" aria-label="Claude" viewBox="-12 -12 24 24" fill="currentColor">
        <title>Claude</title>
        {[-5, 26, 58, 83, 116, 143, 173, 201, 232, 264, 295, 327].map((angle, i) => (
          <path key={angle} transform={`rotate(${angle})`}
            d={i % 3 === 0 ? 'M-1.5 1L-1 -11.6L1.1 -11.8L1.7 1Z' : 'M-1.8 1L-1.2 -10.7L1 -11L1.5 1Z'} />
        ))}
      </svg>
      <svg role="img" aria-label="Gemini" viewBox="0 0 24 24" fill="currentColor">
        <title>Gemini</title>
        <path d="M12 0C12 6.63 17.37 12 24 12C17.37 12 12 17.37 12 24C12 17.37 6.63 12 0 12C6.63 12 12 6.63 12 0Z" />
      </svg>
      <svg role="img" aria-label="ChatGPT" viewBox="-12 -12 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round">
        <title>ChatGPT</title>
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} transform={`rotate(${60 * i})`}
            d="M-3.4 1.963V-5.45L2.1-8.625A5.5 5.5 0 0 1 9.80-1.46" />
        ))}
      </svg>
    </span>
  );
}

const routes = [
  'M80 379V259L160 222L240 259H300',
  'M190 429V309L235 289H270L300 259',
  'M300 259H360L440 296L520 259V139',
  'M300 259L340 229H370L410 209V189',
];

function Diagram() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 520" fill="none" stroke="#b8d3c8" strokeWidth="1.4">
      <defs>
        <path id="plate" d="M300 0 520 101 300 202 80 101Z" />
        <clipPath id="data-plane"><use href="#plate" /></clipPath>
      </defs>
      <path d="M80 139V379M520 139V379M300 240V480" strokeDasharray="4 6" opacity=".55" />

      <g transform="translate(0 278)">
        <use href="#plate" fill="#173740" />
        <path d="M80 101v12l220 101 220-101v-12M300 202v12" />
        <g clipPath="url(#data-plane)" stroke="none" fontFamily="Consolas,monospace" fontSize="17">
          {Array.from({ length: 11 }, (_, row) => (
            <g key={row} transform={`translate(${80 + row * 20} ${98 - row * 9.18}) skewY(24.66)`}>
              <text className="digits" x="-100" textLength="440" lengthAdjust="spacingAndGlyphs"
                fill={row % 4 === 1 ? '#ffad70' : '#a6d4c9'}
                style={{ animationDelay: `-${row * .41}s` }}>
                {'01010101'.repeat(5)}
              </text>
            </g>
          ))}
        </g>
      </g>

      <use href="#plate" y="158" fill="#383b36" stroke="#ffad70" />
      <g stroke="#ffad70" strokeLinejoin="round">
        {routes.map((d, index) => (
          <g key={d}>
            <path d={d} strokeWidth="2" opacity=".7" />
            <path className="packet" d={d} pathLength="100" strokeWidth="4" strokeLinecap="round"
              stroke="#ffe0a9" strokeDasharray="5 100" style={{ animationDelay: index < 2 ? '0s' : '-2s' }} />
          </g>
        ))}
        <path d="M190 209L240 232H270L300 259L330 286H360L410 309" opacity=".7" />
        {[[80,379],[80,259],[160,222],[190,429],[190,309],[190,209],[410,309],[440,296],[520,259]].map(([x,y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="5" fill="#ffad70" />
        ))}
        <circle className="signal" cx="300" cy="259" r="16" />
        <circle cx="300" cy="259" r="8" fill="#ffad70" />
      </g>

      <use href="#plate" y="38" fill="#234650" />
      {/* Project a square interface onto the same plane as the plate. */}
      <g transform="matrix(1 .459 -1 .459 300 38)" strokeWidth="2">
        <rect x="22" y="36" width="135" height="144" rx="6" fill="#16333d" />
        <path d="M22 59H157M53 59V180M32 76H44M32 88H44M32 100H44" />
        <path d="M32 48h1m7 0h1m7 0h1" stroke="#ffad70" strokeWidth="4" strokeLinecap="round" />
        <rect x="65" y="74" width="80" height="57" rx="3" fill="#315962" stroke="none" />
        <path className="chart" pathLength="100" d="M71 119L90 98L103 109L131 86H139" stroke="#ffad70" strokeWidth="4" />
        <path d="M66 147H139M66 158H110" />
        <rect x="166" y="74" width="42" height="104" rx="7" fill="#16333d" />
        <path d="M181 82H193M174 139H199M174 148H192M182 170H192" />
        <circle className="sync" cx="187" cy="111" r="12" strokeWidth="5" stroke="#ffad70" strokeDasharray="56 20" />
      </g>
      <g className="diagram-labels" fontFamily="Consolas" fontSize="15" fill="#faf2da" stroke="none">
        <text x="417" y="53">03 / WEB + APP</text>
        <text x="6" y="219">02 / API</text>
        <text x="399" y="474">01 / DATA</text>
      </g>
    </svg>
  );
}

export function Hero({ content, resumeUrl, reducedMotion, locale }: HeroProps) {
  const [paused, setPaused] = useState(false);
  const no = locale === 'no';
  return (
    <section className="engineering" aria-labelledby="hero-title">
      <div className="intro">
        <div>
          <h1 id="hero-title">{content.role}<span aria-hidden="true">　/　{no ? 'Norge' : 'Norway'}</span></h1>
          <p className="headline">
            {no ? 'Fra klikk' : 'From click'}<br />
            {no ? 'til' : 'to'} <i>{no ? 'handling.' : 'action.'}</i>
          </p>
          <p className="bio">{content.biography}</p>
          <div className="actions">
            <a href="#projects">{content.projects} <span aria-hidden="true">↓</span></a>
            <a href={resumeUrl}>{content.resume} <span aria-hidden="true">↘</span></a>
          </div>
        </div>
        {reducedMotion ? <div><Diagram /></div> : (
          <button
            type="button"
            className="animated-diagram"
            aria-label={no ? 'Sett animasjonen på pause' : 'Pause animation'}
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            <Diagram />
          </button>
        )}
      </div>
      <div className="legend">
        <span>Oslo — Langesund</span>
        <AiMarks />
        <span>{content.eyebrow}</span>
      </div>
    </section>
  );
}
