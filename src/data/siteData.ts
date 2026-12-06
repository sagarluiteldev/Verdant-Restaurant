import { ASSETS } from './assets';

export interface NavItem {
  label: string;
  to: string;
}

export interface FeatureItem {
  numberSrc: string;
  title: string;
  description: string;
  delays: {
    image: number;
    heading: number;
    paragraph: number;
  };
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Menu', to: '/menu' },
  { label: 'Reservation', to: '/reservation' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
];

export const FEATURES: FeatureItem[] = [
  {
    numberSrc: ASSETS.number1,
    title: 'Fresh ingredients',
    description:
      'Dictumst gravida ac felis ipsum nibh orci mattis. In commodo, commodo quis ac non enim.',
    delays: { image: 0.1, heading: 0.2, paragraph: 0.2 },
  },
  {
    numberSrc: ASSETS.number2,
    title: "Chef's specialties",
    description:
      'Nisl amet sed aliquam, lacus sed. Feugiat tristique enim cursus et. Arcu nec tempor a tellus et orci.',
    delays: { image: 0.3, heading: 0.4, paragraph: 0.4 },
  },
  {
    numberSrc: ASSETS.number3,
    title: 'WEDDINGS & EVENTS',
    description:
      'Quisque odio arcu curabitur facilisis. Iaculis ullamcorper facilisis augue tristique amet, semper.',
    delays: { image: 0.5, heading: 0.6, paragraph: 0.6 },
  },
];

export const SLIDER_IMAGES: string[] = [
  ASSETS.slide1,
  ASSETS.slide2,
  ASSETS.slide3,
  ASSETS.slide4,
];

export const LICENSING_IMAGES: string[] = [
  ASSETS.img1,
  ASSETS.img4,
  ASSETS.img3,
  ASSETS.img2,
  ASSETS.slide3,
  ASSETS.slide2,
];

export const SOCIAL_LINKS = [
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/webflow/' },
  { label: 'FACEBOOK', href: 'https://www.facebook.com/webflow/' },
  { label: 'TWITTER', href: 'https://twitter.com/webflow' },
];

export const QUICK_LINKS = [
  { label: 'LICENSING', to: '/template-info/licensing' },
  { label: 'STYLE GUIDE', to: '/template-info/style-guide' },
  { label: 'CHANGELOG', to: '/template-info/changelog' },
];

export const CONTACT_INFO = {
  phone: '800-123-4567',
  email: 'info@yoursite.com',
  addressLine1: '123 West 45th Street',
  addressLine2: 'New York, NY',
};
