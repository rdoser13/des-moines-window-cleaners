import { site } from './site';
import { allServiceAreaCities } from './cities';

// LocalBusiness schema (homepage, about, contact).
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${site.domain}/#business`,
  name: site.name,
  image: `${site.domain}/images/og.jpg`,
  logo: `${site.domain}/images/des-moines-window-cleaners-logo.png`,
  telephone: site.phoneE164,
  email: site.email,
  url: site.domain,
  description:
    'Family-owned window and exterior cleaning company serving the Des Moines metro area. Licensed and insured. Residential and commercial window cleaning, pressure washing, gutter cleaning, and screen cleaning.',
  areaServed: allServiceAreaCities.map((c) => ({ '@type': 'City', name: c })),
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.primaryCity,
    addressRegion: site.stateAbbr,
    addressCountry: 'US',
  },
  openingHours: site.hoursSchema,
  priceRange: site.priceRange,
};

export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: name,
    name: `${name} in ${site.primaryCity}`,
    url: site.domain + path,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: site.name,
      telephone: site.phoneE164,
      url: site.domain,
    },
    areaServed: { '@type': 'City', name: site.primaryCity },
    description,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: site.domain + item.path,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
