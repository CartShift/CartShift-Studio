'use client';
import { useState } from 'react';
import type { CaseStudyMeta } from '@/lib/case-studies';
import { ProjectShowcase, useWork, Action } from './ProjectShowcase';
import s from './Showcase.module.css';
const filters = { all: '', shopify: 'Shopify', wordpress: 'WordPress', webApps: 'Next.js' };
export function WorkPageContent({ caseStudies = [] }: { caseStudies?: CaseStudyMeta[] }) {
  const [key, setKey] = useState<keyof typeof filters>('all');
  const t = useWork();
  const projects = caseStudies.filter(p => p.platform.includes(filters[key]));
  return (
    <div className={s.page}>
      <div className={s.wrap}>
        <header className={s.heading}>
          <h1>{t.stories.title}</h1>
          <div className={s.filters}>
            {(Object.keys(filters) as Array<keyof typeof filters>).map(k => (
              <button type="button" key={k} aria-pressed={key === k} onClick={() => setKey(k)}>
                {t.filters[k]}
              </button>
            ))}
          </div>
        </header>
        <ProjectShowcase projects={projects} />
        <div className={s.end}>
          <h2>
            {t.cta.title} {t.cta.titleSpan}
          </h2>
          <Action href="/free-store-review" label={t.stories.review} />
        </div>
      </div>
    </div>
  );
}
