// Build-time rendering uses the same React pages and styles as visitors see.
// Never generate live password, random or clock outputs into a public HTML file.
import { renderToPipeableStream } from 'react-dom/server';
import App from './App';
import { StaticLocationProvider } from './lib/router';
import type { Writable } from 'node:stream';

export function renderPage(path: string, destination: Writable): Promise<void> {
  return new Promise((resolve, reject) => {
    const stream = renderToPipeableStream(
      <StaticLocationProvider pathname={path}><App /></StaticLocationProvider>,
      {
        onAllReady() { stream.pipe(destination); },
        onShellError(error) { reject(error); },
        onError(error) { reject(error); },
      },
    );
    const timeout = setTimeout(() => {
      stream.abort();
      reject(new Error('Prerender timed out for ' + path));
    }, 15000);
    destination.once('finish', () => { clearTimeout(timeout); resolve(); });
    destination.once('error', error => { clearTimeout(timeout); stream.abort(); reject(error); });
  });
}
