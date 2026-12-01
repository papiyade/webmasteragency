import { describe, expect, it } from 'vitest';
import { clientTestimonials, partners } from '@/lib/wma-social-proof';

describe('Agency social proof', () => {
  it('shows the seven partner logos supplied by WMA', () => {
    expect(partners).toHaveLength(7);
    expect(partners.map(partner => partner.name)).toEqual([
      'Sunu Chon',
      'Ballon d’or',
      'Le Carré',
      'Vista Com',
      'White Dream',
      'Référence Média Groupe',
      'Sundial Brands',
    ]);
  });

  it('gives every testimonial a speaker, an organization, a quote, a logo and a star rating', () => {
    expect(clientTestimonials.length).toBeGreaterThan(0);
    for (const item of clientTestimonials) {
      expect(item.id).toBeTruthy();
      expect(item.name.trim().length).toBeGreaterThan(2);
      expect(item.organization.trim().length).toBeGreaterThan(2);
      expect(item.quote.trim().length).toBeGreaterThan(40);
      expect(item.logo).toMatch(/\.(png|webp|jpe?g|svg)$/);
      expect(item.rating).toBeGreaterThanOrEqual(1);
      expect(item.rating).toBeLessThanOrEqual(5);
    }
  });

  it('keeps testimonial ids unique so the carousel renders one slide each', () => {
    const ids = clientTestimonials.map(item => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('reuses a supplied partner logo for every testimonial', () => {
    const partnerLogos = new Set(partners.map(partner => partner.image));
    for (const item of clientTestimonials) {
      expect(partnerLogos.has(item.logo)).toBe(true);
    }
  });
});
