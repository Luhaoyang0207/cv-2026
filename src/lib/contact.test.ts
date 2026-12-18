import { describe, expect, it } from 'vitest';
import { ContactValidationError, buildMailtoUrl } from './contact';

describe('buildMailtoUrl', () => {
  it('builds an encoded portfolio enquiry from complete form values', () => {
    expect(buildMailtoUrl(
      { name: 'Ada', email: 'ada@example.com', projectType: 'Web app', message: 'Hello & welcome' },
      'luhaoyang1@gmail.com',
    )).toBe('mailto:luhaoyang1@gmail.com?subject=Portfolio%20enquiry%20-%20Web%20app&body=Name%3A%20Ada%0AEmail%3A%20ada%40example.com%0A%0AHello%20%26%20welcome');
  });

  it.each([
    [{ name: '', email: 'ada@example.com', projectType: 'Web app', message: 'Hello' }, 'name'],
    [{ name: 'Ada', email: 'not-an-email', projectType: 'Web app', message: 'Hello' }, 'email'],
    [{ name: 'Ada', email: 'ada@example.com', projectType: '', message: 'Hello' }, 'projectType'],
    [{ name: 'Ada', email: 'ada@example.com', projectType: 'Web app', message: '' }, 'message'],
  ] as const)('rejects an invalid %s value with its stable field name', (values, field) => {
    expect(() => buildMailtoUrl(values, 'luhaoyang1@gmail.com')).toThrow(ContactValidationError);

    try {
      buildMailtoUrl(values, 'luhaoyang1@gmail.com');
    } catch (error) {
      expect(error).toMatchObject({ field });
    }
  });
});
