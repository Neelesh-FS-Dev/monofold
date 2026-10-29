export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  /** Base name of the image in /public/images, e.g. "port8" for port8.webp. */
  image: string;
  /** False for slider entries whose detail page does not exist. */
  hasDetailPage: boolean;
}
