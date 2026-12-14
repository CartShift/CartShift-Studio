'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { CaseStudyMeta } from '@/lib/case-studies';
import { orderProjects } from '@/lib/work-projects';
import type { CSSProperties } from 'react';
import s from './Showcase.module.css';

type Story = { title: string; deck: string; chapters: string[]; outcome: string };
type Labels = Record<
  | 'title'
  | 'review'
  | 'visit'
  | 'zoom'
  | 'close'
  | 'reviewOffer'
  | 'contactOffer'
  | 'more'
  | 'result'
  | 'next'
  | 'role'
  | 'personal'
  | 'contact'
  | 'proof'
  | 'challenge'
  | 'built'
  | 'scope',
  string
> & { projects: Record<string, Story> };
export function useWork() {
  const t = useTranslations();
  return t.raw('work' as never) as {
    stories: Labels;
    platformLabels: Record<'shopify' | 'wordpress' | 'webApp', string>;
    hero: { badge: string };
    filters: Record<string, string>;
    caseStudy: { backToWork: string };
    viewProject: string;
    cta: { title: string; titleSpan: string };
  };
}
export function storyFor(p: CaseStudyMeta, l: Labels): Story {
  return (
    l.projects[p.slug] ?? {
      title: p.title,
      deck: p.summary,
      chapters: p.gallery.map(x => x.alt),
      outcome: p.evidence[0]?.description || p.overview.summary,
    }
  );
}
export function palette(p: CaseStudyMeta) {
  return { '--ink': p.brand.primary } as CSSProperties;
}
export function Context({ p }: { p: CaseStudyMeta }) {
  const { stories: l, platformLabels } = useWork();
  const status = p.attribution ? l.role : p.slug.startsWith('atlas-') ? l.personal : p.projectStage;
  const platform = p.platform.includes('Shopify')
    ? platformLabels.shopify
    : p.platform.includes('WordPress')
      ? platformLabels.wordpress
      : p.platform.includes('Next.js')
        ? platformLabels.webApp
        : p.platform;
  return (
    <div className={s.context}>
      <bdi>{platform}</bdi>
      {status && <span>{status}</span>}
    </div>
  );
}
export function Screen({
  media,
  priority = false,
  large = false,
}: {
  media: CaseStudyMeta['hero'];
  priority?: boolean;
  large?: boolean;
}) {
  return (
    <div className={s.board}>
      <div className={s.window}>
        <div aria-hidden className={s.bar}>
          <i />
          <i />
          <i />
        </div>
        <Image
          src={media.image}
          alt={media.alt}
          width={1440}
          height={1000}
          preload={priority}
          sizes={large ? '(min-width: 1120px) 740px, 94vw' : '(min-width: 850px) 42vw, 94vw'}
        />
      </div>
    </div>
  );
}
export function ProjectShowcase({
  projects,
  home = false,
}: {
  projects: CaseStudyMeta[];
  home?: boolean;
}) {
  const { stories: l, viewProject } = useWork();
  return (
    <div className={s.grid}>
      {orderProjects(projects).map((p, i) => {
        const story = storyFor(p, l);
        const Heading = home ? 'h3' : 'h2';
        return (
          <Link key={p.slug} href={`/work/${p.slug}`} style={palette(p)} className={s.tile}>
            <Screen media={p.hero} priority={!home && i === 0} large={i === 0} />
            <div className={s.copy}>
              <Context p={p} />
              <Heading>
                <bdi>{p.client}</bdi>
              </Heading>
              <p>{story.title}</p>
              {!i && <p className={s.deck}>{story.deck}</p>}
              <span className={s.read}>
                {viewProject}
                <ArrowRight size={18} className="rtl:rotate-180" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export function Action({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link className={s.action} href={href} onClick={onClick}>
      {label}
      <ArrowUpRight aria-hidden className="rtl:-scale-x-100" size={19} />
    </Link>
  );
}
