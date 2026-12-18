import { describe, expect, it } from 'vitest';
import { portfolioContent } from './portfolio';

describe('portfolioContent', () => {
  it('contains the latest CV facts in both locales', () => {
    for (const locale of ['no', 'en'] as const) {
      const content = portfolioContent[locale];
      expect(content.experience[2].role).toBe(locale === 'no' ? 'Skiftleder' : 'Shift Leader');
      expect(content.experience.map(({ period }) => period)).toEqual([
        locale === 'no' ? 'Mars 2025' : 'March 2025', 'August 2024', 'August 2020',
      ]);
      expect(content.skills.groups[2].items).toContain('Cmd');
      expect(content.hero.name).toBe('Haoyang Lu');
      expect(content.contact.email).toBe('luhaoyang1@gmail.com');
      expect(content.contact.phone).toBe('+47 953 66 722');
      expect(content.experience.map((item) => item.company)).toEqual([
        'Liberty Now',
        'Liberty Now',
        'Peking House Langesund',
      ]);
    }
  });
});
