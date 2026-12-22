export const COMPANY_EMAIL = "powerprestation@gmail.com";

export const COMPANY_FOUNDING_YEAR = 2020;

/** Years of existence, so the figure stays correct without yearly edits. */
export function getCompanyYearsOfExistence(now: Date = new Date()): number {
  return Math.max(1, now.getFullYear() - COMPANY_FOUNDING_YEAR);
}

/**
 * Builds a `mailto:` link that opens the visitor's mail client with the
 * recipient and subject pre-filled. Encoded with encodeURIComponent (not
 * URLSearchParams) so spaces become %20: some mail clients show a literal
 * "+" otherwise.
 */
export function buildMailtoHref(email: string, subject?: string): string {
  const trimmedSubject = subject?.trim();
  if (!trimmedSubject) return `mailto:${email}`;
  return `mailto:${email}?subject=${encodeURIComponent(trimmedSubject)}`;
}
