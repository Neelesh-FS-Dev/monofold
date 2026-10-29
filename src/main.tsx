import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { applyPageHead } from './runtime/runtime';

// Head styles and <html> attributes must be in place before React paints the page.
applyPageHead(window.location.pathname);

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root was not found in index.html');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
