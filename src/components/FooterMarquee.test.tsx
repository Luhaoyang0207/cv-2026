import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import '../index.css';
import { FooterMarquee } from './FooterMarquee';

afterEach(cleanup);

function findStyleRules(rules: CSSRuleList): CSSStyleRule[] {
  return Array.from(rules).flatMap((rule) => {
    if (rule instanceof CSSStyleRule) return [rule];
    if ('cssRules' in rule) return findStyleRules((rule as CSSGroupingRule).cssRules);
    return [];
  });
}

describe('FooterMarquee', () => {
  it('applies its animation rule to the rendered marquee element unless reduced motion is requested', () => {
    const { rerender } = render(<FooterMarquee text="HAOYANG LU // FULLSTACK DEVELOPER" />);
    const footer = screen.getByRole('contentinfo');
    const marquee = footer.firstElementChild as HTMLElement;
    const styleRules = Array.from(document.styleSheets).flatMap((sheet) => findStyleRules(sheet.cssRules));
    const animationRule = styleRules.find((rule) => rule.style.animation.includes('footer-marquee'));

    expect(animationRule).toBeDefined();
    expect(marquee.matches(animationRule?.selectorText ?? '')).toBe(true);

    rerender(<FooterMarquee text="HAOYANG LU // FULLSTACK DEVELOPER" reducedMotion />);

    expect(marquee).not.toHaveClass('footer-marquee-motion');
  });
});
