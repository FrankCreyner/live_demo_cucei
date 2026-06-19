import { describe, expect, it } from 'vitest';
import { formatCurrency, formatShortDate, slugify } from '../../utils/formatters';

describe('formatters', () => {
  it('formats currency in USD', () => {
    expect(formatCurrency(1899)).toBe('$1,899.00');
  });

  it('formats ISO dates into readable values', () => {
    expect(formatShortDate('2026-06-18T00:00:00Z')).toContain('2026');
  });

  it('creates URL-friendly slugs', () => {
    expect(slugify('Nebula X15 Pro Laptop')).toBe('nebula-x15-pro-laptop');
  });
});

// Made with Bob
