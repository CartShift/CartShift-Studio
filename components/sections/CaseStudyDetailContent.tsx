'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, ArrowUpRight, ZoomIn, X } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import type { CaseStudy } from '@/lib/case-studies';
import { trackEvent } from '@/lib/analytics';
import { chapterOrder, featured } from '@/lib/work-projects';
import { useWork, storyFor, Context, Screen, Action, palette } from './ProjectShowcase';
import s from './Showcase.module.css';

export function CaseStudyDetailContent({
  caseStudy: p,
  next,
}: {
  caseStudy: CaseStudy;
  next?: Pick<CaseStudy, 'slug' | 'client'>;
}) {
  const { stories: l, caseStudy } = useWork();
  const story = storyFor(p, l);
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const commerce = /Shopify|WooCommerce/.test(p.platform);
  const href = (commerce ? '/free-store-review' : '/contact') + '?case=' + p.slug;
  const cta = (position: string) => (
    <Action
      href={href}
      label={commerce ? l.review : l.contact}
      onClick={() => trackEvent('case_cta_click', { project: p.slug, position })}
    />
  );
  useEffect(() => {
    trackEvent('case_view', { project: p.slug });
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      entries => {
        for (const e of entries)
          if (e.isIntersecting) {
            trackEvent('case_feature_view', { project: p.slug, chapter: e.target.id });
            observer.unobserve(e.target);
          }
      },
      { threshold: 0.35 }
    );
    root.current?.querySelectorAll('section[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [p.slug]);
  const media = active === null ? undefined : p.gallery[active];
  return (
    <article className={s.page} style={palette(p)}>
      <div className={s.wrap}>
        <Link href="/work" className={s.back}>
          <ArrowLeft size={16} className="rtl:rotate-180" />
          {caseStudy.backToWork}
        </Link>
        <header className={s.hero}>
          <div>
            <Context p={p} />
            <div className={s.client}>
              <bdi>{p.client}</bdi>
            </div>
            <h1>{story.title}</h1>
            <p className={s.deck}>{story.deck}</p>
            <div className={s.links}>
              {cta('hero')}
              {p.siteUrl && p.slug !== featured[1] && (
                <a href={p.siteUrl} target="_blank" rel="noopener noreferrer">
                  {l.visit}
                  <ArrowUpRight size={16} className="rtl:-scale-x-100" />
                </a>
              )}
            </div>
          </div>
          <Screen media={p.hero} priority large />
        </header>
        {p.attribution && <p className={s.note}>{p.attribution}</p>}
        <div ref={root}>
          {chapterOrder(p.slug, p.gallery.length).map((idx, i) => {
            const item = p.gallery[idx];
            return (
              <section id={'screen-' + (i + 1)} key={item.image} className={s.chapter}>
                <div>
                  <h2>{story.chapters[i] || item.alt}</h2>
                  <p className={s.deck}>{item.caption}</p>
                </div>
                <button
                  className={s.zoom}
                  type="button"
                  aria-label={l.zoom + ' · ' + (story.chapters[i] || item.alt)}
                  onClick={() => {
                    setActive(idx);
                    modal.current?.showModal();
                  }}
                >
                  <Screen media={item} large />
                  <span>
                    <ZoomIn size={21} />
                  </span>
                </button>
              </section>
            );
          })}
        </div>
        <dialog
          ref={modal}
          aria-label={media?.alt || l.zoom}
          onClose={() => setActive(null)}
          className={s.modal}
          onClick={e => {
            if (e.currentTarget === e.target) modal.current?.close();
          }}
        >
          <button type="button" aria-label={l.close} onClick={() => modal.current?.close()}>
            <X />
          </button>
          {media && (
            <Image
              src={media.image}
              alt={media.alt}
              width={1440}
              height={1000}
              sizes="100vw"
              unoptimized
            />
          )}
        </dialog>
        <div className={s.result}>
          <span>{l.result}</span>
          <h2>{story.outcome}</h2>
        </div>
        <details className={s.details}>
          <summary>{l.more}</summary>
          {p.deliverables.map(d => (
            <div key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.description}</p>
            </div>
          ))}
        </details>
        {p.testimonial && (
          <figure className={s.result}>
            <blockquote>“{p.testimonial.quote}”</blockquote>
            <figcaption>
              {p.testimonial.author} · {p.testimonial.role}
            </figcaption>
          </figure>
        )}
        <div className={s.end}>
          <div>
            <h2>{p.cta?.title || l.contact}</h2>
            <p>{commerce ? l.reviewOffer : p.cta?.description || l.contactOffer}</p>
          </div>
          {cta('footer')}
        </div>
        {next && next.slug !== p.slug && (
          <Link className={s.read} href={`/work/${next.slug}`}>
            {l.next} · <bdi>{next.client}</bdi>
            <ArrowRight className="rtl:rotate-180" />
          </Link>
        )}
      </div>
    </article>
  );
}
