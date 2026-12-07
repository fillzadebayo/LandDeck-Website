import { SITE_CONFIG } from '../config/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildCanonicalUrl(pathname: string, site?: URL): string {
  const base = site ? site.toString().replace(/\/$/, '') : SITE_CONFIG.url;
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${normalizedPath === '/' ? '/' : normalizedPath.replace(/\/$/, '')}`;
}

export function buildAbsoluteAssetUrl(assetPath: string, site?: URL): string {
  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }
  const base = site ? site.toString().replace(/\/$/, '') : SITE_CONFIG.url;
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${base}${normalized}`;
}

export function buildOrganizationSchema(site?: URL, logoPath: string = SITE_CONFIG.logo) {
  const origin = site ? site.toString().replace(/\/$/, '') : SITE_CONFIG.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.name,
    url: origin,
    logo: buildAbsoluteAssetUrl(logoPath, site),
    description: SITE_CONFIG.defaultDescription,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
      jobTitle: 'Founder & Lead Designer',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Abuja',
      addressCountry: 'NG',
    },
    areaServed: ['Africa', 'Europe', 'North America', 'Global'],
    sameAs: [SITE_CONFIG.social.linkedin, SITE_CONFIG.social.instagram],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[], site?: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path, site),
    })),
  };
}

export function buildArticleSchema(
  params: {
    title: string;
    description: string;
    pathname: string;
    image: string;
    publishedDate: string;
    section?: string;
  },
  site?: URL
) {
  const origin = site ? site.toString().replace(/\/$/, '') : SITE_CONFIG.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    image: buildAbsoluteAssetUrl(params.image, site),
    mainEntityOfPage: buildCanonicalUrl(params.pathname, site),
    articleSection: params.section,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: origin,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: origin,
    },
    datePublished: params.publishedDate,
  };
}

export function buildCreativeWorkSchema(
  params: {
    title: string;
    description: string;
    pathname: string;
    image: string;
    client: string;
    sector: string;
    date: string;
    deliverables: string[];
  },
  site?: URL
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: params.title,
    description: params.description,
    image: buildAbsoluteAssetUrl(params.image, site),
    url: buildCanonicalUrl(params.pathname, site),
    about: params.sector,
    keywords: params.deliverables.join(', '),
    datePublished: params.date,
    creator: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
    sourceOrganization: {
      '@type': 'Organization',
      name: params.client,
    },
  };
}
