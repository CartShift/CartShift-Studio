import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getAllCaseStudies, getCaseStudyBySlug } from '@/lib/case-studies';

describe('case study locale handling', () => {
  it('falls back to English for untrusted route segments instead of throwing', () => {
    const english = getAllCaseStudies('en');
    expect(english.length).toBeGreaterThan(1);
    expect(getAllCaseStudies('icon-512.png')).toEqual(english);
    expect(getAllCaseStudies('xmlrpc.php')).toEqual(english);
    expect(getAllCaseStudies('not_a_valid_locale')).toEqual(english);
  });

  it.each([
    ['en', 'Redesigned storefront live'],
    ['he', 'החנות המחודשת באוויר'],
    ['de', 'Neuer Shop live'],
  ])('publishes the refreshed Stiletto case study in %s', (locale, stage) => {
    const study = getCaseStudyBySlug('stiletto-piercing-disposable-jewelry-supply', locale as 'en' | 'he' | 'de');
    expect(study?.projectStage).toBe(stage);
    expect(study?.gallery).toHaveLength(4);
    expect(study?.deliverables).toHaveLength(7);
    expect(study?.evidence.every(item => item.tone === 'qualitative')).toBe(true);
    expect(study?.testimonial).toBeUndefined();
    for (const media of [study?.hero, ...(study?.gallery ?? [])]) {
      expect(media?.alt).toBeTruthy();
      expect(
        existsSync(join(process.cwd(), 'public', (media?.image ?? '').split('?')[0]))
      ).toBe(true);
    }
  });

  it('keeps Hebrew sorting and localized content available', () => {
    expect(getAllCaseStudies('he').length).toBe(getAllCaseStudies('en').length);
  });
});
