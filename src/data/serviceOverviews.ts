import type { ServiceOverview } from '../types/service';

export const serviceOverviews: ServiceOverview[] = [
  {
    index: 1,
    count: '1/4',
    image: '/images/sv14.webp',
    srcSet:
      '/images/sv14-p-500.webp 500w, /images/sv14-p-800.webp 800w, /images/sv14-p-1080.webp 1080w, /images/sv14-p-1600.webp 1600w, /images/sv14.webp 1920w',
    title: 'Brand Strategy',
    description:
      'We define clear brand directions through research, positioning, and strategic thinking that create a strong foundation for growth, helping brands communicate with greater clarity.',
    items: ['Guidelines', 'Mockup', 'Deck', 'Logo', 'Visual identity', 'Packaging'],
    href: '/services/brand-strategy',
    label: 'View more',
  },
  {
    index: 2,
    count: '2/4',
    image: '/images/sv15-2.webp',
    srcSet:
      '/images/sv15-p-500.webp 500w, /images/sv15-p-800.webp 800w, /images/sv15-p-1080.webp 1080w, /images/sv15-2.webp 1920w',
    title: 'Visual Identity',
    description:
      'We create distinctive visual systems that give brands a recognizable and consistent presence, bringing together typography, color, imagery, and detail with purpose.',
    items: ['Logo', 'Packaging', 'Deck', 'Mockup', 'Visual identity', 'Guidelines'],
    href: '/services/visual-identity',
    label: 'View more',
  },
  {
    index: 3,
    count: '3/4',
    image: '/images/sv16.webp',
    srcSet:
      '/images/sv16-p-500.webp 500w, /images/sv16-p-800.webp 800w, /images/sv16-p-1080.webp 1080w, /images/sv16-p-1600.webp 1600w, /images/sv16.webp 1920w',
    title: 'Web Design',
    description:
      'We craft intuitive digital experiences that balance visual clarity, thoughtful interactions, and seamless navigation while staying true to each brand’s unique character.',
    items: ['Visual identity', 'Mockup', 'Guidelines', 'Deck', 'Packaging', 'Logo'],
    href: '/services/web-design',
    label: 'View more',
  },
  {
    index: 4,
    count: '4/4',
    image: '/images/sv17.webp',
    srcSet:
      '/images/sv17-p-500.webp 500w, /images/sv17-p-800.webp 800w, /images/sv17-p-1080.webp 1080w, /images/sv17-p-1600.webp 1600w, /images/sv17.webp 1920w',
    title: 'Web Development',
    description:
      'We bring ideas to life through responsive, reliable, and high-performing digital experiences, built to work seamlessly across devices, screens, and interactions.',
    items: ['Deck', 'Mockup', 'Packaging', 'Guidelines', 'Visual identity', 'Logo'],
    href: '/services/web-development',
    label: 'View more',
  },
];
