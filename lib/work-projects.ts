export const featured = [
  'stiletto-piercing-disposable-jewelry-supply',
  'i-love-my-honeypot-eco-ecommerce',
  'curalife-metabolic-wellness-platform',
];
export function orderProjects<T extends { slug: string }>(studies: T[]) {
  const rank = (s: T) => {
    const position = featured.indexOf(s.slug);
    return position < 0 ? featured.length : position;
  };
  return [...studies].sort((a, b) => rank(a) - rank(b));
}
export function chapterOrder(slug: string, count: number) {
  if (slug === featured[0] && count === 4) return [2, 0, 1, 3];
  if (slug === featured[1] && count === 3) return [1, 0, 2];
  return Array.from({ length: count }, (_, i) => i);
}
