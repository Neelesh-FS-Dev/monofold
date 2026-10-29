export interface FaqItem {
  /** Webflow variant id shared by every element of the accordion item. */
  variantId: string;
  /** Webflow background variant number (background-color-N). */
  backgroundIndex: number;
  question: string;
  answer: string;
}

interface FaqQuestion {
  question: string;
  answer: string;
  /** The first question on the page wraps onto a second line. */
  titleBreak?: boolean;
}

export interface FaqGroup {
  heading: string;
  /** Position of the heading in the layout (title-faq _N). */
  index: number;
  items: FaqQuestion[];
}
