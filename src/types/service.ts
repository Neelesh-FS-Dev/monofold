export interface Service {
  slug: string;
  title: string;
}

export interface ServiceOverview {
  /** Position in the stacked service list (svef-wrap-item _N). */
  index: number;
  /** Counter label shown on the card, e.g. "1/4". */
  count: string;
  image: string;
  srcSet: string;
  title: string;
  description: string;
  items: string[];
  href: string;
  label: string;
}
