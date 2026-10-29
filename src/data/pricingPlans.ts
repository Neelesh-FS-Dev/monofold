import type { PricingPlan } from '../types/pricing';

export const pricingPlans: PricingPlan[] = [
  {
    wrapClass: 'pr-item fade-in-up',
    innerClass: 'pricing-item',
    icon: '/images/p1.svg',
    name: 'Starter',
    price: '$299',
    period: '/ Month',
    description:
      'A focused creative package for brands looking to establish a distinctive and consistent digital presence.',
    features: [
      'Creative direction & strategy',
      'Custom visual design',
      'Up to 2 revision rounds',
      'Project delivery support',
    ],
    button: { href: '/contact-us', label: 'Get started now', variant: 'full-width' },
  },
  {
    wrapClass: 'pr-item fade-in-up-2',
    innerClass: 'pricing-item _2',
    icon: '/images/p2.svg',
    name: 'Signature',
    price: '$399',
    period: '/ Month',
    description:
      'A complete creative experience for ambitious brands seeking a refined digital presence built.',
    features: [
      'Full creative direction',
      'Brand & visual identity',
      'Custom website design',
      'Motion & interaction',
    ],
    button: { href: '/contact-us', label: 'Get started now', variant: 'full-width' },
  },
  {
    wrapClass: 'pr-item _3 fade-in-up-4',
    innerClass: 'pricing-item _3',
    icon: '/images/p3.svg',
    name: 'Scale',
    price: '$599',
    period: '/ Month',
    description: 'A flexible creative package for growing brands ready to expand their digital presence.',
    features: [
      'Extended creative direction',
      'Brand & visual identity',
      'Custom website design',
      'Ongoing design support',
    ],
    button: { href: '/contact-us', label: 'Get started now', variant: 'full-width' },
  },
];
