import { describe, it, expect } from 'vitest';
import { classifyInquiry } from '@/lib/services/inquiry-classification';

describe('classifyInquiry', () => {
  it('flags a vendor pitch selling observability to the studio', () => {
    const result = classifyInquiry({
      company: 'LogBrew',
      message:
        'I wanted to introduce our observability platform. We help agencies catch errors for your clients. Book a demo this week?',
    });
    expect(result.classification).toBe('vendor_pitch');
    expect(result.vendorSignals.length).toBeGreaterThanOrEqual(2);
  });

  it('keeps a real store lead as store_lead', () => {
    const result = classifyInquiry({
      message: 'Our Shopify store has a conversion problem at checkout. We need help with product pages.',
    });
    expect(result.classification).toBe('store_lead');
  });

  it('does not demote a store owner who mentions a tool they use', () => {
    const result = classifyInquiry({
      message:
        'Our store uses an analytics tool and a free trial app, but checkout conversion dropped. Please review our Shopify store.',
    });
    expect(result.classification).not.toBe('vendor_pitch');
  });

  it('returns unknown for a generic message with no signals', () => {
    expect(classifyInquiry({ message: 'Hello, please contact me.' }).classification).toBe('unknown');
  });

  it('recognizes Hebrew store inquiries', () => {
    expect(classifyInquiry({ message: 'החנות שלנו צריכה עזרה עם המרות' }).classification).toBe('store_lead');
  });
});
