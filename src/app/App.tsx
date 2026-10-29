import { Suspense } from 'react';
import { RuntimeStarter } from '../runtime/RuntimeStarter';
import { normalizePath } from '../runtime/runtime';
import { pages } from './routes';

export default function App() {
  const Page = pages[normalizePath(window.location.pathname)] ?? pages['/404'];

  return (
    <Suspense fallback={null}>
      <Page />
      <RuntimeStarter />
    </Suspense>
  );
}
