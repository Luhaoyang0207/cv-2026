interface FooterMarqueeProps {
  text: string;
  reducedMotion?: boolean;
}

export function FooterMarquee({ text, reducedMotion = false }: FooterMarqueeProps) {
  const repeatedText = `${text} // ${text} // ${text} // `;

  return (
    <footer className="footer-marquee" aria-label={text}>
      <div className={reducedMotion ? undefined : 'footer-marquee-motion'}>{repeatedText}</div>
    </footer>
  );
}
