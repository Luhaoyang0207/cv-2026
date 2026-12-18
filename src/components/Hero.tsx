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

function Diagram({ no }: { no: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 520" fill="none" stroke="#b8d3c8" strokeWidth="1.4">
      <defs><path id="plate" d="M300 0 520 101 300 202 80 101Z"/>
      <pattern id="lines" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9 9 0" opacity=".5" stroke="#8db9ad"/></pattern></defs>
      <path d="M80 140V378M520 140V378M300 40V480" strokeDasharray="4 6"/>
      <g className="layer" transform="translate(0 278)"><use href="#plate" fill="url(#lines)"/><path d="M80 101v12l220 101 220-101v-12M300 202v12"/></g>
      <g className="layer" transform="translate(0 158)" stroke="#ffad70"><use href="#plate" fill="#443e37"/><g>{Array.from({ length: 22 }, (_, i) => (
                <ellipse key={i} cx="300" cy="101" rx={i * 6 + 4} ry={i * 2.7 + 2} />
              ))}</g></g>
      <g className="layer" transform="translate(0 38)"><use href="#plate" fill="#254853"/><path d="M145 139 292 71 455 145M186 157 330 91M230 177 375 110M275 198 418 132"/></g>
      <g fill="#ffad70" stroke="none"><circle cx="300" cy="240" r="6"/><circle cx="80" cy="259" r="6"/><circle cx="520" cy="259" r="6"/></g>
      <g fontFamily="Consolas" fontSize="15" fill="#faf2da" stroke="none"><text x="417" y="53">03 / {no ? 'MOBILAPP' : 'APP'}</text><text x="6" y="219">02 / {no ? 'SKY' : 'CLOUD'}</text><text x="399" y="474">01 / {no ? 'ENHET' : 'DEVICE'}</text></g>
    </svg>
  );
}

export function Hero({ content, resumeUrl, reducedMotion, locale }: HeroProps) {
  const no = locale === 'no';
  return (
    <section className="engineering" aria-labelledby="hero-title">
      <div className="intro">
        <div>
          <h1 id="hero-title">{content.role}<span aria-hidden="true">　/　{no ? 'Norge' : 'Norway'}</span></h1>
          <p className="headline">
            {no ? 'Fra enhet' : 'From device'}<br />
            {no ? 'til' : 'to'} <i>{no ? 'sky.' : 'cloud.'}</i>
          </p>
          <p className="bio">{content.biography}</p>
          <div className="actions">
            <a href="#projects">{content.projects} <span aria-hidden="true">↓</span></a>
            <a href={resumeUrl}>{content.resume} <span aria-hidden="true">↘</span></a>
          </div>
        </div>
        <div className={reducedMotion ? undefined : 'animated-diagram'}>
          <Diagram no={no} />
        </div>
      </div>
      <div className="legend">
        <span>Oslo — Langesund</span>
        <AiMarks />
        <span>{content.eyebrow}</span>
      </div>
    </section>
  );
}
