import type { Locale, PortfolioContent } from '../types/portfolio';

interface HeroProps {
  content: PortfolioContent['hero'];
  resumeUrl: string;
  reducedMotion: boolean;
  locale: Locale;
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
      <g fontFamily="Consolas" fontSize="15" fill="#faf2da" stroke="none"><text x="403" y="63">03 / {no ? 'MOBILAPP' : 'APP'}</text><text x="6" y="244">02 / {no ? 'SKY' : 'CLOUD'}</text><text x="399" y="474">01 / {no ? 'ENHET' : 'DEVICE'}</text></g>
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
      <div className="legend"><span>Oslo — Langesund</span><b aria-hidden="true">✳</b>{content.eyebrow}</div>
    </section>
  );
}
