export interface NavLink {
  label: string;
  path: string;
}

export interface ClientLogoAsset {
  name: string;
  src: string;
  width: number;
  height: number;
}

export const SITE_CONFIG = {
  name: 'LandDeck',
  legalName: 'LandDeck (WithLandDeck)',
  domain: 'withlanddeck.com',
  url: 'https://withlanddeck.com',
  tagline: 'Evolve Your Story. Amplify Your Impact.',
  defaultTitle: 'LandDeck — Visual Communication for Organisations That Matter',
  defaultDescription:
    'LandDeck partners with NGOs, policy organisations, and international development bodies to design impact reports, policy decks, and data visuals that get read — and acted on.',
  defaultOgImage: '/assets/aistudio/LandDeck_438ac45f.jpg',
  email: 'temitopeadebayo751@yahoo.com',
  phone: '+234 8160894126',
  phoneHref: 'tel:+2348160894126',
  location: 'Abuja, Nigeria',
  locationSummary: 'Abuja, Nigeria — working with clients globally.',
  responseTime: 'We respond within 24 hours on business days.',
  founder: 'Tope Adebayo',
  social: {
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
  },
  heroBgImage: '/assets/aistudio/LandDeck_438ac45f.jpg',
  ctaBgImage: '/assets/aistudio/Group_2_copy_594b5efb.jpg',
  logo: '/assets/aistudio/LandDeck_Logo_035bda1d.png',
  favicon: '/assets/aistudio/LandDeck_Favicon2_16b6ce6f.png',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Work', path: '/work' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Approach', path: '/approach' },
  { label: 'Insights', path: '/insights' },
];

export const FOOTER_NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Work', path: '/work' },
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'About', path: '/about' },
  { label: 'Approach', path: '/approach' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];

export const UPLOADED_CLIENT_LOGOS: ClientLogoAsset[] = [
  { name: 'Nigerian Wind Energy Council', src: '/assets/aistudio/Asset_14_026332e5.webp', width: 142, height: 54 },
  { name: 'Crossboda', src: '/assets/aistudio/Asset_17_df75fb33.webp', width: 208, height: 54 },
  { name: 'Aviva', src: '/assets/aistudio/Asset_13_18cf3278.webp', width: 148, height: 56 },
  { name: 'dowins', src: '/assets/aistudio/Layer_2__2__f620e282.webp', width: 153, height: 39 },
  { name: 'AfriLabs', src: '/assets/aistudio/Asset_11_0a7efa73.webp', width: 159, height: 35 },
  { name: 'Creditpoint', src: '/assets/aistudio/Asset_10_9ed5e1e2.webp', width: 179, height: 27 },
  { name: 'Gravity', src: '/assets/aistudio/Asset_16_0a438f1f.webp', width: 199, height: 51 },
  { name: 'Nadroi Facility Management LTD', src: '/assets/aistudio/Asset_15_602018c3.webp', width: 207, height: 45 },
];
