import { describe, expect, it } from 'vitest';
import { getAllCaseStudies } from '@/lib/case-studies';
import { chapterOrder, featured, orderProjects } from '@/lib/work-projects';
import { readFileSync, existsSync } from 'node:fs';

describe('project stories', () => {
  it.each(['en', 'he', 'de'])('pairs each chapter with one real capture in %s', locale => {
    const projects = orderProjects(getAllCaseStudies(locale));
    const stories = JSON.parse(readFileSync(`messages/src/${locale}/work-stories.json`, 'utf8'))
      .work.stories.projects;
    expect(projects.slice(0, 3).map(p => p.slug)).toEqual(featured);
    for (const p of projects) {
      const order = chapterOrder(p.slug, p.gallery.length);
      expect(stories[p.slug].chapters).toHaveLength(order.length);
      expect([...order].sort()).toEqual(p.gallery.map((_, i) => i));
      for (const m of [p.hero, ...p.gallery])
        expect(existsSync('public' + m.image.split('?')[0])).toBe(true);
    }
    expect(projects[0].gallery[chapterOrder(featured[0], 4)[0]].image).toContain('gallery-03');
    expect(projects[1].projectStage).toBeTruthy();
    expect(projects[2].attribution).toBeTruthy();
  });
});
