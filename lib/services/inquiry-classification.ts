export type InquiryClassification = 'store_lead' | 'vendor_pitch' | 'unknown';

export interface InquiryClassificationResult {
  classification: InquiryClassification;
  vendorSignals: string[];
  storeSignals: string[];
}

const vendorPatterns: Array<[string, RegExp]> = [
  ['introducing_product', /\b(i wanted to introduce|introducing|meet)\b.{0,60}\b(platform|tool|software|solution|product)\b/i],
  ['our_product', /\bour (platform|tool|software|solution|product|observability|analytics|app)\b/i],
  ['book_demo', /\b(book|schedule|arrange) (a )?(demo|call|meeting)\b/i],
  ['helps_agencies', /\bwe help (agencies|studios|shopify agencies|ecommerce agencies)\b/i],
  ['partnership_pitch', /\b(partnership opportunity|partner program|reseller|white[- ]label (our|the)|referral program)\b/i],
  ['selling_to_you', /\b(for your (clients|agency|studio|team)|add .{0,40} to your (offer|services|stack)|offer .{0,40} to your clients)\b/i],
  ['vendor_tooling', /\b(observability|error tracking|uptime monitoring|lead generation software|outreach automation)\b/i],
  ['pricing_pitch', /\b(pricing|plans) (start|starting) at\b|\bfree trial\b/i],
];

const storePatterns: Array<[string, RegExp]> = [
  ['our_store', /\b(our|my) (shopify )?(store|shop|website|site)\b/i],
  ['store_url', /\bhttps?:\/\/[^\s]+\.(com|co\.il|io|store|shop)\b/i],
  ['store_problem', /\b(conversion|checkout|cart abandonment|product pages?|store speed|shopify (store|site|theme)|redesign|migration to shopify)\b/i],
  ['seeking_help', /\b(need|looking for|want) (help|someone|a developer|an agency).{0,60}\b(store|shopify|website|conversion|sales)\b/i],
  ['hebrew_store', /(החנות|האתר|חנות השופיפיי|המרות|צ׳קאאוט|עגלת הקניות)/],
];

export function classifyInquiry(input: {
  message?: string | null;
  company?: string | null;
  projectType?: string | null;
  interest?: string | null;
}): InquiryClassificationResult {
  const text = [input.message, input.company, input.projectType, input.interest]
    .filter(Boolean)
    .join('\n');
  const vendorSignals = vendorPatterns.filter(([, re]) => re.test(text)).map(([name]) => name);
  const storeSignals = storePatterns.filter(([, re]) => re.test(text)).map(([name]) => name);

  // Conservative: a vendor pitch needs at least two independent signals and
  // must outweigh store signals, so a real store owner mentioning a tool
  // they use is never demoted.
  if (vendorSignals.length >= 2 && vendorSignals.length > storeSignals.length) {
    return { classification: 'vendor_pitch', vendorSignals, storeSignals };
  }
  if (storeSignals.length > 0) {
    return { classification: 'store_lead', vendorSignals, storeSignals };
  }
  return { classification: 'unknown', vendorSignals, storeSignals };
}
