import { describe, expect, it } from 'vitest';
import { getAllCaseStudies, getCaseStudyBySlug, normalizeCaseStudyRecord } from '@/lib/case-studies';

describe('case studies normalization', () => {
  it('loads localized structured fields from markdown frontmatter', () => {
    const study = getCaseStudyBySlug('alondon-community-portal', 'he');

    expect(study).not.toBeNull();
    expect(study?.overview.title).toContain('לרענן פורטל');
    expect(study?.hero.alt).toContain('עלונדון');
    expect(study?.gallery[0]?.image).not.toBe(study?.hero.image);
    expect(study?.gallery[0]?.caption).toContain('עמודי כתבה');
    expect(study?.siteUrl).toBe('https://alondon.net/');
  });

  it('loads current structured evidence for the CuraLife case study', () => {
    const study = getCaseStudyBySlug('curalife-metabolic-wellness-platform', 'en');

    expect(study).not.toBeNull();
    expect(study?.platform).toContain('Shopify');
    expect(study?.evidence).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          value: 'Patient intake flow',
          context: expect.stringContaining('Next.js'),
          tone: 'qualitative',
        }),
        expect.objectContaining({
          value: 'Connected commerce and CRM',
          context: expect.stringContaining('commerce, CRM'),
          tone: 'qualitative',
        }),
      ])
    );
    expect(study?.attribution).toContain('Full Stack Developer & R&D Lead');
    const hebrewStudy = getCaseStudyBySlug('curalife-metabolic-wellness-platform', 'he');
    for (const localized of [study, hebrewStudy]) {
      const publishedClaims = JSON.stringify({ evidence: localized?.evidence, results: localized?.results });
      expect(publishedClaims).not.toMatch(/85%|60%|99\.9%|Thousands onboarded|אלפים נקלטו/);
      expect(localized?.evidence.every((item) => item.tone === 'qualitative')).toBe(true);
    }
    expect(study?.cta?.title).toContain('complex Shopify');
  });

  it('uses explicit portfolio order for the Work narrative', () => {
    const studies = getAllCaseStudies('en');

    expect(studies.slice(0, 3).map(study => study.slug)).toEqual([
      'curalife-metabolic-wellness-platform',
      'i-love-my-honeypot-eco-ecommerce',
      'stiletto-piercing-disposable-jewelry-supply',
    ]);
  });

  it('supports case studies that omit duration metadata', () => {
    const study = getCaseStudyBySlug('pedro-music-digital-release-store', 'en');

    expect(study).not.toBeNull();
    expect(study?.duration).toBe('');
    expect(study?.platform).toContain('WooCommerce');
  });

  it('loads Atlas Irwin with homepage-led assets and qualitative evidence', () => {
    const study = getCaseStudyBySlug('atlas-irwin-music-identity', 'en');

    expect(study).not.toBeNull();
    expect(study?.siteUrl).toBe('https://atlasirwin.com/');
    expect(study?.platform).toBe('Next.js + Vercel');
    expect(study?.thumbnail).toBe('/images/case-studies/atlas-irwin-music-identity/hero.jpg');
    expect(study?.gallery[0]?.image).not.toBe(study?.hero.image);
    expect(study?.evidence).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          value: 'Brand-first Hero',
          tone: 'qualitative',
        }),
      ])
    );
  });

  it('loads Hands & Vision as a bilingual WordPress and WooCommerce case study', () => {
    const englishStudy = getCaseStudyBySlug('hands-and-vision-artist-collective', 'en');
    const hebrewStudy = getCaseStudyBySlug('hands-and-vision-artist-collective', 'he');

    expect(englishStudy).not.toBeNull();
    expect(englishStudy?.siteUrl).toBe('https://handsandvision.com/');
    expect(englishStudy?.platform).toBe('WordPress + WooCommerce');
    expect(englishStudy?.gallery).toHaveLength(3);
    expect(englishStudy?.evidence).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ value: '8 Service Areas', tone: 'qualitative' }),
        expect.objectContaining({ value: '7 Artist Profiles', tone: 'qualitative' }),
        expect.objectContaining({ value: '70 Gallery Works', tone: 'qualitative' }),
      ])
    );

    expect(hebrewStudy?.title).toContain('Hands & Vision');
    expect(hebrewStudy?.hero.supportingCopy).toContain('דו-לשונית');
    expect(hebrewStudy?.content).toContain('## האתגר');
  });

  it('keeps the hero as the thumbnail without repeating it when dedicated gallery screens exist', () => {
    const normalized = normalizeCaseStudyRecord(
      {
        title: 'Homepage First',
        client: 'Client',
        industry: 'Retail',
        platform: 'Shopify',
        summary: 'Case study summary',
        thumbnail: '/images/homepage-first/thumb.jpg',
        hero: {
          image: '/images/homepage-first/hero.jpg',
          alt: 'Homepage screenshot',
          supportingCopy: 'Homepage first copy',
        },
        gallery: [
          {
            image: '/images/homepage-first/gallery-02.jpg',
            alt: 'Secondary screen',
            caption: 'Secondary screen caption',
          },
          {
            image: '/images/homepage-first/hero.jpg',
            alt: 'Duplicate homepage shot',
            caption: 'Duplicate homepage shot',
          },
        ],
      },
      '',
      'en',
      'homepage-first'
    );

    expect(normalized.thumbnail).toBe('/images/homepage-first/hero.jpg');
    expect(normalized.gallery[0]).toMatchObject({
      image: '/images/homepage-first/gallery-02.jpg',
      alt: 'Secondary screen',
      caption: 'Secondary screen caption',
    });
    expect(normalized.gallery).toHaveLength(1);
  });

  it('normalizes legacy result rows into evidence entries when evidence is missing', () => {
    const normalized = normalizeCaseStudyRecord(
      {
        title: 'Legacy Study',
        client: 'Legacy Client',
        industry: 'Retail',
        platform: 'Shopify',
        duration: '2 weeks',
        summary: 'Legacy summary',
        heroImage: '/images/legacy/hero.jpg',
        thumbnail: '/images/legacy/thumb.jpg',
        results: [
          {
            metric: 'Localization',
            before: 'Partial',
            after: 'Complete',
            improvement: 'Finished',
          },
        ],
      },
      '',
      'en',
      'legacy-study'
    );

    expect(normalized.brand.primary).toBeTruthy();
    expect(normalized.hero.image).toBe('/images/legacy/hero.jpg');
    expect(normalized.evidence).toHaveLength(1);
    expect(normalized.evidence[0]).toMatchObject({
      title: 'Localization',
      value: 'Finished',
      before: 'Partial',
      after: 'Complete',
    });
  });
});
