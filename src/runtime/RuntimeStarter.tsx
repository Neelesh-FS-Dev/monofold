import { useEffect } from 'react';
import { runPageRuntime } from './runtime';

/**
 * Starts the legacy vendor scripts once the page it sits beside has committed to the DOM.
 * Rendered after each page so the animation runtime always finds the elements it binds to.
 */
export function RuntimeStarter() {
  useEffect(() => {
    void runPageRuntime(window.location.pathname);
  }, []);

  return null;
}
