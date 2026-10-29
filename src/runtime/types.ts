export type InlineStepId = 'touch' | 'webfont' | 'lenis' | 'gsap' | 'password';

export type ScriptStep = {
  type: 'script';
  /** Path relative to the site root, for example `js/gsap.min.js`. */
  src: string;
  integrity: string | null;
  crossOrigin: boolean;
};

export type InlineStep = {
  type: 'inline';
  id: InlineStepId;
};

export type PageMeta = {
  title: string;
  description: string;
  image: string;
};

export type PageRuntime = {
  /** Attributes the legacy export set on the <html> element, such as data-wf-page. */
  htmlAttrs: Record<string, string>;
  /** Page-specific <style> blocks from the legacy <head>. */
  headStyles: string[];
  /** Scripts and inline init steps, in the order the legacy page ran them. */
  steps: (ScriptStep | InlineStep)[];
  meta: PageMeta;
};
