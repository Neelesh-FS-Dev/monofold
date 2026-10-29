export interface Testimonial {
  name: string;
  position: string;
  avatar: string;
  /** Responsive avatar sources; only some testimonials provide them. */
  avatarSrcSet?: string;
  quote: string;
}
