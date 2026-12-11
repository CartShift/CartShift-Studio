import { ProjectShowcase } from './ProjectShowcase';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { CaseStudyMeta } from '@/lib/case-studies';
import { getTranslations } from 'next-intl/server';

interface CaseStudiesTeaserProps {
  caseStudies: CaseStudyMeta[];
  locale: 'en' | 'he' | 'de';
}

export async function CaseStudiesTeaser({ caseStudies, locale }: CaseStudiesTeaserProps) {
  if (caseStudies.length === 0) return null;

  const t = await getTranslations({ locale, namespace: 'featuredWork' });

  return (
    <section
      aria-labelledby="featured-work-title"
      className="bg-surface-50 px-4 py-20 text-surface-900 dark:bg-surface-950 dark:text-white sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl md:mb-14">
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {t('eyebrow')}
          </span>
          <h2
            id="featured-work-title"
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"
          >
            {t('title')}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-600 dark:text-surface-300 md:text-lg">
            {t('description')}
          </p>
        </div>

        <ProjectShowcase projects={caseStudies} home />
        <div className="mt-10">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-surface-300 px-5 py-3 font-semibold transition-colors hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 dark:border-white/20 dark:hover:bg-white/5"
          >
            {t('viewAll')}
            <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
