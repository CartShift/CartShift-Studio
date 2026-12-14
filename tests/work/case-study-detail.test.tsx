import { describe, expect, it } from 'vitest';
import { render, screen } from '../utils/test-utils';
import { CaseStudyDetailContent } from '@/components/sections/CaseStudyDetailContent';
import type { CaseStudy } from '@/lib/case-studies';

const baseCaseStudy: CaseStudy = {
  slug: 'test-case-study',
  title: 'Test Case Study',
  client: 'Test Client',
  industry: 'Health & Wellness',
  platform: 'Shopify',
  duration: '8 weeks',
  featured: true,
  siteUrl: 'https://example.com',
  attribution: 'Work completed in an in-house product role.',
  cta: {
    title: 'Need a clearer Shopify buying journey?',
    description: 'We can help connect UX, content, and implementation.',
  },
  brand: {
    primary: '#8db43f',
    accent: '#f6df87',
  },
  hero: {
    image: '/images/case-studies/test/hero.jpg',
    alt: 'Test homepage hero',
    supportingCopy: 'A concise editorial summary of the project.',
  },
  overview: {
    title: 'Turning complexity into a calmer shopping flow',
    summary:
      'We rebuilt the storefront around clarity, education, and better guided navigation across the catalog.',
  },
  thumbnail: '/images/case-studies/test/gallery-01.jpg',
  heroImage: '/images/case-studies/test/hero.jpg',
  summary: 'Structured summary for the project.',
  results: [
    {
      metric: 'Localization',
      before: 'Partial',
      after: 'Complete',
      improvement: 'Finished',
    },
  ],
  services: ['UX/UI Design', 'Localization'],
  deliverables: [
    {
      title: 'Guided merchandising',
      description: 'Product discovery was reframed around clearer paths and supporting content.',
    },
  ],
  gallery: [
    {
      image: '/images/case-studies/test/gallery-01.jpg',
      alt: 'Gallery shot one',
      caption: 'Homepage hierarchy after the redesign.',
    },
  ],
  evidence: [
    {
      title: 'Localization completed',
      value: 'RTL Complete',
      description: 'The storefront now supports Hebrew and RTL layouts end to end.',
      context: 'Observed in the delivered storefront.',
      before: 'Partial',
      after: 'Complete',
      tone: 'qualitative',
    },
  ],
  testimonial: {
    quote: 'The new structure finally makes the catalog feel easy to navigate.',
    author: 'Noa Levi',
    role: 'Founder',
  },
  content: '## Notes\n\nAdditional context about the build.',
};

describe('CaseStudyDetailContent', () => {
  it('renders the lean story page without specification sections', () => {
    render(<CaseStudyDetailContent caseStudy={baseCaseStudy} />);

    expect(screen.getByRole('heading', { name: 'Test Case Study' })).toBeInTheDocument();
    expect(screen.queryByText('The proof')).not.toBeInTheDocument();
    expect(screen.queryByText('The challenge')).not.toBeInTheDocument();
    expect(screen.queryByText('What we built')).not.toBeInTheDocument();
    expect(screen.queryByText('Scope of work')).not.toBeInTheDocument();
    expect(screen.queryByText('RTL Complete')).not.toBeInTheDocument();
    expect(screen.queryByText('Observed in the delivered storefront.')).not.toBeInTheDocument();
    expect(screen.getByText('Homepage hierarchy after the redesign.')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Need a clearer Shopify buying journey?' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Visit website/i })).toHaveAttribute(
      'href',
      'https://example.com'
    );
  }, 15_000);

  it('gracefully skips optional sections when data is missing', () => {
    const minimalCaseStudy: CaseStudy = {
      ...baseCaseStudy,
      gallery: [],
      evidence: [],
      testimonial: undefined,
      content: '',
    };

    render(<CaseStudyDetailContent caseStudy={minimalCaseStudy} />);

    expect(screen.getByRole('heading', { name: 'Test Case Study' })).toBeInTheDocument();
    expect(screen.queryByText('The proof')).not.toBeInTheDocument();
    expect(screen.queryByText('RTL Complete')).not.toBeInTheDocument();
  });

  it('does not render evidence metrics on the lean page', () => {
    const measuredCaseStudy: CaseStudy = {
      ...baseCaseStudy,
      evidence: [
        {
          title: 'Integration stability',
          value: 'Example measured KPI',
          description: 'Synthetic data used only to test the quantitative display.',
          context: 'Test fixture, not a real customer claim.',
          tone: 'quantitative',
        },
      ],
    };

    render(<CaseStudyDetailContent caseStudy={measuredCaseStudy} />);

    expect(screen.queryByText('The proof')).not.toBeInTheDocument();
    expect(screen.queryByText('Example measured KPI')).not.toBeInTheDocument();
  });

  it('renders in RTL mode for Hebrew locale', () => {
    const { container } = render(<CaseStudyDetailContent caseStudy={baseCaseStudy} />, {
      locale: 'he',
    });

    expect(container.firstChild).toHaveAttribute('dir', 'rtl');
  });
});
