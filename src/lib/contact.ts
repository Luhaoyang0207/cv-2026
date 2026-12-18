export interface ContactFormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export type ContactField = keyof ContactFormValues;

export class ContactValidationError extends Error {
  constructor(public readonly field: ContactField) {
    super(`Invalid contact field: ${field}`);
    this.name = 'ContactValidationError';
  }
}

export function buildMailtoUrl(values: ContactFormValues, recipient: string): string {
  const fields: ContactField[] = ['name', 'email', 'projectType', 'message'];
  const invalidField = fields.find((field) => !values[field].trim())
    ?? (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) ? 'email' : undefined);

  if (invalidField) {
    throw new ContactValidationError(invalidField);
  }

  const subject = `Portfolio enquiry - ${values.projectType}`;
  const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
