import { describe, expect, it } from 'vitest';
import { portfolioContent } from './portfolio';

describe('portfolioContent', () => {
  it('keeps locale structures aligned and exposes exactly three upcoming projects', () => {
    expect(Object.keys(portfolioContent.no)).toEqual(Object.keys(portfolioContent.en));
    expect(portfolioContent.no.projects.items).toHaveLength(3);
    expect(portfolioContent.en.projects.items).toHaveLength(3);
    expect(portfolioContent.no.projects.items.every((project) => project.status === 'upcoming')).toBe(true);
  });

  it('contains the latest CV facts in both locales', () => {
    for (const locale of ['no', 'en'] as const) {
      const content = portfolioContent[locale];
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

  it('keeps upcoming project placeholders free of unprovided technology and category claims', () => {
    for (const locale of ['no', 'en'] as const) {
      const upcomingProjects = portfolioContent[locale].projects.items.filter(
        (project) => project.status === 'upcoming',
      );

      expect(upcomingProjects).toHaveLength(3);
      expect(
        upcomingProjects.every(
          (project) => project.category === '' && project.technologies.length === 0,
        ),
      ).toBe(true);
    }
  });
});
