import { pageRuntime } from './pageRuntime.ts';
import type { InlineStep, InlineStepId, PageMeta, PageRuntime, ScriptStep } from './types.ts';

type LenisInstance = { destroy: () => void };

declare global {
  interface Window {
    WebFont?: { load: (config: object) => void };
    Lenis?: new (options: object) => LenisInstance;
    gsap?: { registerPlugin: (...plugins: unknown[]) => void };
    SplitText?: unknown;
    ScrollTrigger?: unknown;
    Observer?: unknown;
    CustomEase?: unknown;
  }
}

// Lenis drives its own animation frames for the life of the page, so no reference is kept.
let runtimeStarted = false;

const inlineSteps: Record<InlineStepId, () => void> = {
  // Applied synchronously in applyPageHead, before first paint.
  touch: () => undefined,
  webfont: () => {
    window.WebFont?.load({
      google: {
        families: ['DM Sans:300,400,500,600,700', 'Geist:400,500,600,700'],
      },
    });
  },
  lenis: () => {
    if (window.Lenis) {
      new window.Lenis({
        autoRaf: true,
        duration: 1,
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
    }
  },
  gsap: () => {
    window.gsap?.registerPlugin(window.SplitText, window.ScrollTrigger, window.Observer, window.CustomEase);
  },
  password: () => {
    if (!/[?&]e=1(&|$)/.test(window.location.search)) return;
    const message = document.querySelector<HTMLElement>('.w-password-page.w-form-fail');
    if (message) message.style.display = 'block';
  },
};

export function normalizePath(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

// Unknown URLs use the 404 page's data, so its scripts and head still apply.
export function getPageRuntime(pathname: string): PageRuntime {
  return pageRuntime[normalizePath(pathname)] ?? pageRuntime['/404'];
}

function setMetaTag(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function applyPageMeta({ title, description, image }: PageMeta): void {
  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:image', image);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', image);
}

function markTouchSupport(): void {
  // The legacy export marks touch devices with these classes; the page CSS depends on them.
  const root = document.documentElement;
  root.classList.add('w-mod-js');
  if ('ontouchstart' in window) {
    root.classList.add('w-mod-touch');
  }
}

/** Applies the page's <html> attributes, head styles and metadata. Runs before the first render. */
export function applyPageHead(pathname: string): void {
  const page = getPageRuntime(pathname);

  for (const [name, value] of Object.entries(page.htmlAttrs)) {
    document.documentElement.setAttribute(name, value);
  }
  for (const css of page.headStyles) {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }
  applyPageMeta(page.meta);
  markTouchSupport();
}

function loadScript({ src, integrity, crossOrigin }: ScriptStep): Promise<void> {
  const url = `/${src}`;
  if (document.querySelector(`script[src="${url}"]`)) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    // Dynamically inserted scripts run out of order unless async is off.
    script.async = false;
    if (integrity) script.integrity = integrity;
    if (crossOrigin) script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${url}`));
    document.body.appendChild(script);
  });
}

const GSAP_PLUGIN = /\/(gsap|splittext|scrolltrigger|observer|customease)\.min\./;

// The Webflow runtime starts as soon as it loads on an already-parsed page, so GSAP and its
// plugins must be in place first; in the legacy page they were ready because it waited for DOMContentLoaded.
function isGsapStep(step: ScriptStep | InlineStep): boolean {
  return step.type === 'inline' ? step.id === 'gsap' : GSAP_PLUGIN.test(step.src);
}

/**
 * Loads the legacy vendor scripts and runs their init steps. GSAP goes first; the rest keep legacy order.
 * A failed step is logged and the rest still run, so one missing file does not stop the menu and animations.
 */
export async function runPageRuntime(pathname: string): Promise<void> {
  if (runtimeStarted) return;
  runtimeStarted = true;

  const page = getPageRuntime(pathname);
  const steps = [...page.steps.filter(isGsapStep), ...page.steps.filter((step) => !isGsapStep(step))];
  for (const step of steps) {
    try {
      if (step.type === 'script') {
        await loadScript(step);
      } else {
        inlineSteps[step.id]();
      }
    } catch (error: unknown) {
      console.error('Legacy page runtime step failed', step, error);
    }
  }
}
