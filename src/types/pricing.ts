import type { ButtonVariant } from '../components/ui/buttonVariants';

export interface PricingPlan {
  /** Webflow wrapper classes; they carry the entrance animation delay for each card. */
  wrapClass: string;
  innerClass: string;
  icon: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  button: { href: string; label: string; variant: ButtonVariant };
}
