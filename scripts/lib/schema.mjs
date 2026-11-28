import { SITE, abs } from './layout.mjs';

export const serviceNode = (s) => ({
  '@type': 'Service',
  '@id': abs(`/servicios/${s.slug}#service`),
  name: s.name,
  description: s.answer.replace(/<[^>]+>/g, ''),
  serviceType: s.name,
  url: abs(`/servicios/${s.slug}`),
  provider: { '@id': abs('/#org') },
  areaServed: SITE.countries.map(([n]) => ({ '@type': 'Country', name: n })),
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'CLP',
    lowPrice: s.precio.lowClp,
    highPrice: s.precio.highClp,
    offerCount: 1,
    availability: 'https://schema.org/InStock'
  }
});

export const articleNode = ({ path, headline, description, datePublished, dateModified }) => ({
  '@type': 'Article',
  headline,
  description,
  mainEntityOfPage: abs(path),
  datePublished,
  dateModified: dateModified || datePublished,
  inLanguage: 'es-CL',
  author: { '@id': abs('/#org') },
  publisher: { '@id': abs('/#org') },
  image: abs('/assets/og.jpg')
});

export const itemListNode = (name, items) => ({
  '@type': 'ItemList',
  name,
  itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: abs(p) }))
});
